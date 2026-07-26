// src/components/Footer.jsx
import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Footer() {
  const { personal, socials } = portfolioData;
  const year = new Date().getFullYear();

  const links = [
    { href: `mailto:${socials.email}`, icon: Mail, label: "Email" },
    { href: socials.github, icon: Github, label: "GitHub" },
    { href: socials.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: socials.leetcode, icon: Code2, label: "LeetCode" },
  ].filter((l) => l.href);

  return (
    <footer className="border-t border-border px-6 md:px-8 py-8">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono-label text-xs text-zinc-500">
          © {year} {personal.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-5">
          {links.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="text-zinc-500 hover:text-accent transition-colors"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
