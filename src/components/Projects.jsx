// src/components/Projects.jsx
import { Github, ExternalLink } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

function ProjectCard({ project }) {
  return (
    <div className="card-glow group relative flex flex-col rounded-2xl border border-border bg-surface p-6 h-full">
      {project.featured && (
        <span className="font-mono-label text-[11px] uppercase tracking-wider text-accent mb-3">
          Featured
        </span>
      )}

      <h3 className="font-display text-lg font-semibold text-zinc-100">
        {project.title}
      </h3>

      <p className="mt-3 text-sm text-zinc-400 leading-relaxed flex-1">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tag) => (
          <span
            key={tag}
            className="font-mono-label text-[11px] px-2.5 py-1 rounded-full border border-border text-zinc-400 bg-surface-2"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4 pt-4 border-t border-border">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-accent transition-colors"
          >
            <Github size={16} />
            Code
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-accent transition-colors"
          >
            <ExternalLink size={16} />
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="px-6 md:px-8 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono-label text-xs uppercase tracking-wider text-accent">
            Projects
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-zinc-50">
            Things I&apos;ve built
          </h2>
          <p className="mt-4 text-zinc-400">
            A mix of security research, systems experiments, and applied ML — from classical ciphers to SDN failure recovery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
