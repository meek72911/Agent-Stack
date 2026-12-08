import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock3 } from "lucide-react";
import { tools, verifiedOn } from "@/lib/tool-library/catalog";
import { getTool, guides } from "@/lib/tool-library/guides";

type Props = { params: { slug: string } };

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map(({ id }) => ({ slug: id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const guide = guides.find(({ id }) => id === params.slug);
  return guide ? { title: guide.title, description: guide.summary } : {};
}

export default function GuidePage({ params }: Props) {
  const guide = guides.find(({ id }) => id === params.slug);
  if (!guide) notFound();

  const recommended = getTool(guide.defaultTool);

  return (
    <main id="main" className="shell inner-page">
      <Link className="back-link" href="/#collections"><ArrowLeft size={16} aria-hidden="true" /> All collections</Link>
      <header className="page-heading">
        <p className="eyebrow">{guide.label}</p>
        <h1>{guide.title}</h1>
        <p>{guide.summary}</p>
        <span className="section-meta"><Clock3 size={16} aria-hidden="true" /> {guide.time}</span>
      </header>
      <div className="guide-layout">
        <div className="guide-content">
          <section className="recommendation" aria-labelledby="recommended-heading">
            <p className="eyebrow">Recommended tool</p>
            <h2 id="recommended-heading">{recommended.name}</h2>
            <p>{guide.reason}</p>
            <a className="button button-primary" href={recommended.tryUrl}>Open {recommended.name} <ArrowUpRight size={16} aria-hidden="true" /></a>
          </section>
          <section className="guide-section" id="steps">
            <h2>Follow the guide</h2>
            <p><strong>Before you start</strong> · {guide.prerequisites}</p>
            <ol className="steps">
              {guide.steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                  {step.command && <pre><code>{step.command}</code></pre>}
                </li>
              ))}
            </ol>
            <div className="outcome"><Check size={21} aria-hidden="true" /><div><h3>Expected result</h3><p>{guide.outcome}</p></div></div>
          </section>
        </div>
        <aside className="alternatives">
          <h2>When to pick another tool</h2>
          <ul>
            {guide.alternatives.map(({ tool, when }) => (
              <li key={tool}><a className="inline-link" href={`#${tool}`}>{getTool(tool).name} <ArrowRight size={15} aria-hidden="true" /></a><p>{when}</p></li>
            ))}
          </ul>
        </aside>
      </div>
      <section className="guide-section tool-list" id="tools" aria-labelledby="tools-heading">
        <div className="section-heading"><h2 id="tools-heading">Tools in this collection</h2><span className="section-meta">Upstream checked {verifiedOn}</span></div>
        <div className="tool-grid">
          {tools.filter(({ collection }) => collection === guide.id).map((tool) => (
            <article key={tool.id} id={tool.id} className="tool-card">
              <header><h3>{tool.name}</h3>{tool.tested && <span className="tested-label"><Check size={14} aria-hidden="true" /> Tested</span>}</header>
              <p>{tool.summary}</p>
              <dl>
                <dt>License</dt><dd><a href={tool.licenseUrl}>{tool.license}</a></dd>
                <dt>Platforms</dt><dd>{tool.platforms}</dd>
                <dt>Setup</dt><dd>{tool.setup}</dd>
                <dt>Cost</dt><dd>{tool.cost}</dd>
              </dl>
              <h4>Quick start</h4>
              <p>{tool.quickStart}</p>
              {tool.command && <pre><code>{tool.command}</code></pre>}
              {tool.tested && <p className="test-note"><strong>Test record</strong> · {tool.tested}</p>}
              <div className="tool-links">
                <a className="button button-primary" href={tool.tryUrl}>Try {tool.name} <ArrowUpRight size={15} aria-hidden="true" /></a>
                <a className="inline-link" href={tool.repo}>Official repo <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
