// src/components/Hero.jsx
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  ArrowRight,
  FileDown,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Hero() {
  const { personal, socials } = portfolioData;

  const socialLinks = [
    { href: `mailto:${socials.email}`, icon: Mail, label: "Email" },
    { href: socials.github, icon: Github, label: "GitHub" },
    { href: socials.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: socials.leetcode, icon: Code2, label: "LeetCode" },
  ].filter((s) => s.href);

  return (
    <section
      id="about"
      className="relative pt-40 pb-24 px-6 md:px-8 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl grid lg:grid-cols-[1fr_280px] gap-16 items-center">
        {/* Left Content */}
        <div>
          {personal.availableForWork && (
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="font-mono-label text-xs text-zinc-400">
                Open to internships &amp; research collaborations
              </span>
            </div>
          )}

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-zinc-50 max-w-3xl">
            {personal.name}
          </h1>

          <p className="mt-4 font-mono-label text-accent text-sm sm:text-base">
            {personal.role}
          </p>

          <p className="mt-2 font-mono-label text-zinc-300 text-sm sm:text-base">
            {personal.tagline}
          </p>

          <p className="mt-6 text-zinc-400 text-base sm:text-lg max-w-2xl leading-relaxed">
            {personal.bio}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent text-zinc-950 font-medium px-6 py-3 text-sm hover:shadow-glow transition-all"
            >
              View Projects
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-zinc-200 hover:border-accent-dim hover:text-accent transition-colors"
            >
              Contact Me
            </a>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm text-zinc-400 hover:text-accent transition-colors"
            >
              <FileDown size={16} />
              Resume
            </a>
          </div>

          <div className="mt-12 flex items-center gap-5">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="text-zinc-500 hover:text-accent transition-colors"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Right Profile Image */}
        <div className="hidden lg:flex justify-center">
          <img
            src="/profile.jpg"
            alt="Mullunja Stuthi"
            className="w-60 h-60 rounded-full object-cover border border-border shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}