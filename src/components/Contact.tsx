"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { PROFILE } from "@/data/portfolio";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${senderEmail ? ` (${senderEmail})` : ""}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
      <SectionHeading
        index="07"
        eyebrow="Get in Touch"
        title="Let's build something thoughtful"
        description="Available for AI / ML, Data Analytics, and Technical Operations opportunities."
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <FadeIn className="space-y-6 lg:col-span-5">
          <div className="space-y-4 rounded-2xl border border-border bg-surface p-7">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm text-foreground transition-colors hover:text-accent"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-strong hover:text-foreground cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-accent" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 border-b border-border pb-4">
              <Phone className="h-4 w-4 text-accent" />
              <a
                href={`tel:${PROFILE.phone}`}
                className="text-sm text-foreground transition-colors hover:text-accent"
              >
                {PROFILE.phone}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-accent" />
              <span className="text-sm text-muted">{PROFILE.location}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <a
              href={PROFILE.cvPath}
              download
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-contrast transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
            <a
              href={PROFILE.portfolioPdfPath}
              download
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <FileText className="h-4 w-4" />
              Portfolio PDF
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-border bg-surface p-7 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Sharma"
                  className="w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-subtle/70 focus:border-accent focus:outline-none"
                />
              </label>

              <label className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                  Your Email
                </span>
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-subtle/70 focus:border-accent focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                Message
              </span>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or collaboration..."
                className="w-full resize-none rounded-xl border border-border bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-subtle/70 focus:border-accent focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-subtle">
                Opens your default email client with a pre-filled draft.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/50 bg-accent-soft px-6 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-accent-contrast cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Compose Email
              </button>
            </div>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
