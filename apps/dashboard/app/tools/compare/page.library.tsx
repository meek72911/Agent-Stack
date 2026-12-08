import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Comparer } from "@/components/tool-library/comparer";

export const metadata: Metadata = {
  title: "Screenshot comparer",
  description: "Compare two screenshots with a slider. Both images stay in your browser.",
};

export default function ComparePage() {
  return (
    <main id="main" className="shell inner-page compare-page">
      <Link className="back-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> Tool library</Link>
      <header className="page-heading">
        <p className="eyebrow">Browser demo</p>
        <h1>Screenshot comparer</h1>
        <p>Pick two screenshots and drag the divider to see what changed. Images stay in your browser.</p>
      </header>
      <Comparer />
    </main>
  );
}
