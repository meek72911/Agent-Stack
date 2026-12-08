"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { searchLibrary } from "@/lib/tool-library/search";

const examples = ["Send a file from Android to Windows", "Find broken links", "Test an Android App Bundle"];

export function TaskSearch() {
  const [query, setQuery] = useState("");
  const results = searchLibrary(query);
  const active = query.trim().length > 0;

  return (
    <div className="task-search">
      <div className="search-field">
        <Search size={22} aria-hidden="true" />
        <input
          type="search"
          id="task"
          aria-labelledby="task-heading"
          aria-controls="task-results"
          placeholder="e.g. send a file from Android to Windows"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {active && (
          <button type="button" aria-label="Clear search" onClick={() => {
            document.getElementById("task")?.focus();
            setQuery("");
          }}><X size={19} aria-hidden="true" /></button>
        )}
      </div>
      <div className="examples">
        {examples.map((example) => (
          <button type="button" key={example} onClick={() => setQuery(example)}>{example}</button>
        ))}
      </div>
      <div id="task-results" className={active ? "results active" : "results"}>
        <p role="status" className={active ? "result-count" : "sr-only"}>
          {active && (results.length ? `${results.length} matching ${results.length === 1 ? "guide" : "guides"}` : "No matches. Try a tool name or one of the tasks above.")}
        </p>
        {active && results.map(({ guide, tool }) => (
          <article key={guide.id} className="result-item">
            <div>
              <h2 className="result-title"><Link href={`/guides/${guide.id}/`}>{guide.title}</Link></h2>
              <p><strong>{tool.name}</strong> · {tool.summary}</p>
            </div>
            <Link className="inline-link" href={`/guides/${guide.id}/#${tool.id}`}>
              Try this tool <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
