import Link from "next/link";
import { AppWindow, ArrowDown, ArrowRight, ArrowUpRight, PackageCheck, PanelsTopLeft, Smartphone } from "lucide-react";
import { TaskSearch } from "@/components/tool-library/task-search";
import { guides, getTool } from "@/lib/tool-library/guides";
import { tools } from "@/lib/tool-library/catalog";

const icons = { "website-launch": AppWindow, "phone-to-pc": Smartphone, "android-release": PackageCheck };

export default function HomePage() {
  return (
    <main id="main">
      <section className="home-hero">
        <div className="shell hero-inner">
          <div className="hero-content">
            <p className="eyebrow"><span className="status-dot" /> Open-source tool library</p>
            <h1 id="task-heading">What are you<br className="desktop-break" /> trying to do?</h1>
            <p className="hero-description">Find a tool for the job and a guide to get it working.</p>
            <TaskSearch />
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-grid" />
            <div className="art-wire" />
            <div className="art-tile art-tile-web"><AppWindow size={43} strokeWidth={1.35} /></div>
            <div className="art-tile art-tile-phone"><Smartphone size={47} strokeWidth={1.35} /></div>
            <div className="art-tile art-tile-release"><PackageCheck size={49} strokeWidth={1.35} /></div>
            <span className="art-cross cross-top" /><span className="art-cross cross-bottom" />
          </div>
        </div>
      </section>

      <section className="shell collections" id="collections" aria-labelledby="collection-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Start with a task</p><h2 id="collection-heading">Browse collections</h2></div>
          <span className="section-meta">{tools.length} tools <span aria-hidden="true">/</span> {guides.length} guides</span>
        </div>
        <div className="collection-grid">
          {guides.map((guide) => {
            const Icon = icons[guide.id];
            return (
              <article className={`collection-card ${guide.id}`} key={guide.id}>
                <div className="card-top"><span className="collection-icon"><Icon size={24} aria-hidden="true" /></span><span className="card-count">{tools.filter((tool) => tool.collection === guide.id).length} tools</span></div>
                <h3><Link className="card-link" href={`/guides/${guide.id}/`}>{guide.label}</Link></h3>
                <p>{guide.summary}</p>
                <div className="card-bottom"><span>Start with <strong>{getTool(guide.defaultTool).name}</strong></span><ArrowUpRight size={19} aria-hidden="true" /></div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="shell demo-section" aria-labelledby="demo-heading">
        <div className="demo-card">
          <div>
            <p className="eyebrow"><PanelsTopLeft size={17} aria-hidden="true" /> Browser demo</p>
            <h2 id="demo-heading">Compare two screenshots</h2>
            <p>Spot what changed with a before-and-after slider. Images stay on your device.</p>
            <Link className="button button-light" href="/tools/compare/">Open comparer <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="demo-art" aria-hidden="true">
            <div className="demo-art-panel"><div /><div /><div /></div>
            <div className="demo-art-panel demo-art-after"><div /><div /><div /></div>
            <div className="demo-art-divider"><ArrowDown size={18} /></div>
          </div>
        </div>
      </section>
    </main>
  );
}
