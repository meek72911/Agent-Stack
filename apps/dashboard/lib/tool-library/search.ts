import { tools } from "./catalog";
import { getTool, guides } from "./guides";

const stop = new Set(["a", "an", "and", "can", "do", "for", "from", "how", "i", "in", "my", "of", "on", "the", "to", "with"]);

function tokenize(text: string) {
  return text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

export function searchLibrary(query: string) {
  const wordsInOrder = tokenize(query);
  const tokens = [...new Set(wordsInOrder.filter((word) => !stop.has(word)))];
  const normalizedQuery = ` ${wordsInOrder.join(" ")} `;
  const matchesName = (name: string) => normalizedQuery.includes(` ${tokenize(name).join(" ")} `);
  const score = (text: string) => {
    const words = new Set(tokenize(text));
    return tokens.filter((token) => words.has(token)).length;
  };

  return guides
    .map((guide) => {
      const rankedTools = tools
        .filter((tool) => tool.collection === guide.id)
        .map((tool) => ({
          tool,
          score: (matchesName(tool.name) ? 5 : 0) + score(`${tool.keywords} ${tool.summary} ${tool.platforms}`),
        }))
        .sort((a, b) => b.score - a.score || Number(b.tool.id === guide.defaultTool) - Number(a.tool.id === guide.defaultTool));
      const highest = rankedTools[0];
      const defaultTool = getTool(guide.defaultTool);
      return {
        guide,
        tool: highest.score > 0 ? highest.tool : defaultTool,
        score: score(`${guide.title} ${guide.keywords}`) + highest.score,
      };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score);
}
