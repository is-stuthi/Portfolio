// src/components/Experience.jsx
import { portfolioData } from "@/data/portfolioData";

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="px-6 md:px-8 py-24 border-t border-border">
      <div className="mx-auto max-w-4xl">
        <div className="max-w-2xl">
          <p className="font-mono-label text-xs uppercase tracking-wider text-accent">
            Experience
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-zinc-50">
            Where I&apos;ve worked &amp; studied
          </h2>
        </div>

        <div className="mt-14 relative">
          {/* Vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] top-2 bottom-2 w-px bg-border"
          />

          <ol className="space-y-12">
            {experience.map((item) => (
              <li key={`${item.role}-${item.org}`} className="relative pl-10">
                {/* Node */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg"
                />

                <p className="font-mono-label text-xs text-zinc-500">{item.date}</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-zinc-100">
                  {item.role}
                </h3>
                <p className="text-sm text-accent">{item.org}</p>

                <ul className="mt-4 space-y-2">
                  {item.points.map((point, i) => (
                    <li
                      key={i}
                      className="text-sm text-zinc-400 leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-zinc-600"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
