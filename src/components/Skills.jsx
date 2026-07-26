// src/components/Skills.jsx
import { portfolioData } from "@/data/portfolioData";

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="px-6 md:px-8 py-24 border-t border-border">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono-label text-xs uppercase tracking-wider text-accent">
            Skills
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-zinc-50">
            Toolbox
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono-label text-sm text-zinc-500 mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-sm px-3 py-1.5 rounded-lg border border-border bg-surface text-zinc-300 hover:border-accent-dim hover:text-accent transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
