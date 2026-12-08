import type { Metadata } from "next";
import Link from "next/link";
import { Github, Layers3 } from "lucide-react";
import { repoUrl } from "@/lib/tool-library/catalog";
import "./library.css";

const sourceRef = process.env.VERCEL_GIT_COMMIT_SHA ?? "HEAD";

export const metadata: Metadata = {
  title: { default: "AgentStack — Open-source tool library", template: "%s | AgentStack" },
  description: "Find an open-source tool for your task and get started with a practical guide.",
  icons: { icon: "/library-icon.svg" },
};

export default function LibraryLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="wordmark" href="/" aria-label="AgentStack home">
              <span className="brand-icon"><Layers3 size={19} aria-hidden="true" /></span>
              AgentStack<span className="wordmark-dot">.</span>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/#collections">Collections</Link>
              <Link href="/tools/compare/">Comparer</Link>
            </nav>
            <a className="source-link" href={repoUrl} aria-label="AgentStack on GitHub">
              <Github size={17} aria-hidden="true" /><span>GitHub</span>
            </a>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell footer-inner">
            <span>AgentStack <span className="muted">/</span> Open-source tool library</span>
            <div>
              <a href={`${repoUrl}/blob/${sourceRef}/CONTRIBUTING.md`}>Contribute</a>
              <a href={repoUrl}>Source code</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
