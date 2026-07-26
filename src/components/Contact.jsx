// src/components/Contact.jsx
"use client";

import { useState } from "react";
import { Mail, Github, Linkedin, Code2, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

const STATUS = {
  IDLE: "idle",
  SENDING: "sending",
  SUCCESS: "success",
  ERROR: "error",
};

export default function Contact() {
  const { socials } = portfolioData;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(STATUS.IDLE);

  const quickLinks = [
    { href: `mailto:${socials.email}`, icon: Mail, label: socials.email },
    { href: socials.github, icon: Github, label: "GitHub" },
    { href: socials.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: socials.leetcode, icon: Code2, label: "LeetCode" },
  ].filter((l) => l.href);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(STATUS.SENDING);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus(STATUS.SUCCESS);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus(STATUS.ERROR);
    }
  };

  return (
    <section id="contact" className="px-6 md:px-8 py-24 border-t border-border">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Left: intro + quick links */}
        <div className="lg:col-span-2">
          <p className="font-mono-label text-xs uppercase tracking-wider text-accent">
            Contact
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-zinc-50">
            Let&apos;s talk
          </h2>
          <p className="mt-4 text-zinc-400 leading-relaxed max-w-sm">
            Have an internship opportunity, research collaboration, project idea, or just want to connect? 
            Feel free to reach out.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            {quickLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm text-zinc-300 hover:text-accent transition-colors w-fit"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface">
                  <Icon size={16} />
                </span>
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-mono-label text-xs text-zinc-500">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="rounded-lg border border-border bg-surface px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-accent-dim outline-none transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-mono-label text-xs text-zinc-500">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="rounded-lg border border-border bg-surface px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-accent-dim outline-none transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="font-mono-label text-xs text-zinc-500">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="What would you like to talk about?"
              className="resize-none rounded-lg border border-border bg-surface px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-accent-dim outline-none transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={status === STATUS.SENDING}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent text-zinc-950 font-medium px-6 py-3 text-sm hover:shadow-glow transition-all disabled:opacity-60 disabled:cursor-not-allowed w-fit"
          >
            {status === STATUS.SENDING ? "Sending..." : "Send Message"}
            <Send size={16} />
          </button>

          {status === STATUS.SUCCESS && (
            <p className="inline-flex items-center gap-2 text-sm text-emerald-400">
              <CheckCircle2 size={16} />
              Message sent — thanks for reaching out, I&apos;ll reply soon.
            </p>
          )}
          {status === STATUS.ERROR && (
            <p className="inline-flex items-center gap-2 text-sm text-red-400">
              <AlertCircle size={16} />
              Something went wrong. Please email me directly instead.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
