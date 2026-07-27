// src/components/Awards.jsx
import { Award } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Awards() {
  const { awards } = portfolioData;

  if (!awards || awards.length === 0) return null;

  return (
    <section id="awards" className="px-6 md:px-8 py-24 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono-label text-xs uppercase tracking-wider text-accent">
            Recognition
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-zinc-50">
            Awards &amp; Certifications
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {awards.map((award, i) => (
            <li
              key={i}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 hover:border-accent-dim transition-colors"
            >
              <Award size={18} className="mt-0.5 shrink-0 text-accent" />
              <span className="text-sm text-zinc-300 leading-relaxed">{award}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}