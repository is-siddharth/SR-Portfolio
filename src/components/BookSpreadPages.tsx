"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Feather,
  FileText,
  Flame,
  GraduationCap,
  Lightbulb,
  Mail,
  MapPin,
  PenTool,
  Phone,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  SKILL_GROUPS,
  type Project,
} from "@/data/portfolio";
import type { JournalPost } from "@/lib/journal";
import { withBasePath } from "@/lib/assetPath";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";
import { TechBadge, TechIconChip } from "./TechIcon";

export interface BookSpread {
  id: string;
  chapterLabel: string;
  shortTitle: string;
  leftFolio: string;
  rightFolio: string;
  leftTitle: string;
  rightTitle: string;
  left: ReactNode;
  right: ReactNode;
}

/* -------------------------------------------------------------------------- */
/*                       SHARED SMALL EDITORIAL HELPERS                       */
/* -------------------------------------------------------------------------- */
function PageKicker({
  children,
  tone = "rust",
}: {
  children: ReactNode;
  tone?: "rust" | "earth";
}) {
  return (
    <p
      className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
        tone === "earth" ? "text-secondary" : "text-accent"
      }`}
    >
      {children}
    </p>
  );
}

function CitationRow({
  pub,
}: {
  pub: (typeof PUBLICATIONS)[number];
}) {
  const [copied, setCopied] = useState(false);
  const isBook = pub.type === "Book" || pub.type === "Book Chapter";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pub.citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="rounded-[3px] border border-border bg-surface/80 p-3.5"
      style={{
        borderLeftWidth: "3px",
        borderLeftColor: isBook ? "var(--accent)" : "var(--secondary)",
      }}
    >
      <div className="mb-1 flex items-center justify-between font-mono text-[10px]">
        <span className={isBook ? "text-accent" : "text-secondary"}>
          {pub.type}
        </span>
        <span className="text-subtle">{pub.year}</span>
      </div>
      <h4 className="font-serif text-[18px] leading-snug text-foreground">
        {pub.title}
      </h4>
      <p className="mt-0.5 text-[11px] text-muted">{pub.venue}</p>
      <div className="mt-2.5 flex items-center justify-between border-t border-border/70 pt-2">
        <span className="truncate pr-2 font-mono text-[9.5px] text-subtle">
          {pub.doi ? pub.doi : "Double9 Books"}
        </span>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-1 rounded-[2px] border border-border bg-background px-2 py-0.5 font-mono text-[9.5px] text-muted hover:border-border-strong hover:text-foreground cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-2.5 w-2.5 text-secondary" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-2.5 w-2.5" />
                Cite
              </>
            )}
          </button>
          {pub.doi && (
            <a
              href={`https://doi.org/${pub.doi}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-[2px] border border-border bg-background px-2 py-0.5 font-mono text-[9.5px] text-muted hover:border-accent hover:text-accent"
            >
              DOI
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ContactLetterForm() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Correspondence from ${name || "Reader"}`
    );
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${senderEmail ? ` (${senderEmail})` : ""}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2 rounded-[3px] border border-border bg-surface/85 p-3.5 text-xs">
        <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex items-center gap-2 text-foreground hover:text-accent"
          >
            <Mail className="h-3.5 w-3.5 text-accent" />
            <span className="truncate">{PROFILE.email}</span>
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-label="Copy email"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] border border-border bg-background text-muted hover:text-foreground cursor-pointer"
          >
            {copiedEmail ? (
              <Check className="h-3 w-3 text-secondary" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
          </button>
        </div>
        <div className="flex items-center justify-between text-muted">
          <a
            href={`tel:${PROFILE.phone}`}
            className="inline-flex items-center gap-2 hover:text-accent"
          >
            <Phone className="h-3.5 w-3.5 text-accent" />
            {PROFILE.phone}
          </a>
          <span className="inline-flex items-center gap-1 text-[11px] text-subtle">
            <MapPin className="h-3 w-3" />
            {PROFILE.location}
          </span>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-[3px] border border-border bg-surface/75 p-4"
      >
        <div className="grid gap-2.5 sm:grid-cols-2">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-[2px] border border-border bg-background px-3 py-2 text-xs text-foreground placeholder:text-subtle/75 focus:border-accent focus:outline-none"
          />
          <input
            type="email"
            required
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            placeholder="Your email"
            className="w-full rounded-[2px] border border-border bg-background px-3 py-2 text-xs text-foreground placeholder:text-subtle/75 focus:border-accent focus:outline-none"
          />
        </div>
        <textarea
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write a brief note..."
          className="w-full resize-none rounded-[2px] border border-border bg-background px-3 py-2 text-xs text-foreground placeholder:text-subtle/75 focus:border-accent focus:outline-none"
        />
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] text-subtle">
            Opens default mail app
          </span>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-[2px] bg-accent px-4 py-1.5 text-xs font-medium text-accent-contrast hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            <Send className="h-3 w-3" />
            Send Letter
          </button>
        </div>
      </form>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                     TECHNICAL / RECRUITER SPREADS                          */
/* -------------------------------------------------------------------------- */
export function buildRecruiterSpreads(opts: {
  onSelectProject: (p: Project) => void;
  goToSpread: (index: number, side?: "left" | "right") => void;
}): BookSpread[] {
  const exp = EXPERIENCE[0];
  const aiProjects = PROJECTS.slice(0, 2);
  const mlProject = PROJECTS[2];

  return [
    {
      id: "cover",
      chapterLabel: "Front Matter",
      shortTitle: "Cover",
      leftFolio: "i",
      rightFolio: "ii",
      leftTitle: "Frontispiece",
      rightTitle: "Siddharth Rana",
      left: (
        <div className="flex h-full flex-col justify-between py-2">
          <div>
            <PageKicker tone="earth">To Become · Volume I</PageKicker>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] text-foreground">
              Technical <span className="italic text-secondary">Edition</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              A structured monograph of applied AI, data analytics pipelines,
              academic content operations, and peer-reviewed research.
            </p>
          </div>

          <div className="my-6 grid grid-cols-2 gap-2.5">
            {PROFILE.quickMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-[3px] border border-border bg-surface/85 px-3 py-2.5"
              >
                <div className="font-serif text-2xl leading-none text-accent">
                  {m.value}
                </div>
                <div className="mt-1 font-mono text-[10px] text-muted">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 border-t border-border pt-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
              Quick Index
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              {[
                { label: "01 · Selected Works", spread: 1 },
                { label: "02 · SciAstra Ops", spread: 2 },
                { label: "03 · Papers & Toolkit", spread: 3 },
                { label: "04 · Profile & Contact", spread: 4 },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => opts.goToSpread(item.spread, "left")}
                  className="flex items-center justify-between border-b border-border/60 py-1 text-left text-muted transition-colors hover:text-accent cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3 w-3 opacity-60" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
      right: (
        <div className="flex h-full flex-col justify-between py-1">
          <div className="flex items-center justify-between">
            <PageKicker tone="earth">Plate 01 · Portrait</PageKicker>
            <span className="font-mono text-[10px] text-subtle">
              {PROFILE.location}
            </span>
          </div>

          <div className="mx-auto my-3 w-full max-w-[248px] overflow-hidden rounded-[3px] border border-border-strong bg-surface p-1.5">
            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[2px] border border-border bg-[#e8e1d5]">
              <Image
                src={withBasePath("/images/sr-technical.png")}
                alt="Siddharth Rana, Technical Edition portrait"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 248px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="space-y-2.5 text-center">
            <div>
              <h1 className="font-serif text-3xl leading-none text-foreground">
                Siddharth <span className="italic">Rana</span>
              </h1>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                {PROFILE.tagline}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5">
              <a
                href={PROFILE.cvPath}
                download
                className="inline-flex items-center gap-1.5 rounded-[2px] bg-secondary px-4 py-2 text-xs font-medium text-accent-contrast hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV
              </a>
              <button
                type="button"
                onClick={() => opts.goToSpread(1, "left")}
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-foreground hover:border-accent hover:text-accent cursor-pointer"
              >
                Turn to Chapter I
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "projects",
      chapterLabel: "Chapter I",
      shortTitle: "Projects",
      leftFolio: "01",
      rightFolio: "02",
      leftTitle: "AI & RAG Systems",
      rightTitle: "Analytics & ML",
      left: (
        <div className="space-y-4">
          <div className="border-b border-border pb-3">
            <PageKicker tone="earth">Chapter I · Selected Works</PageKicker>
            <h2 className="mt-1 font-serif text-3xl text-foreground">
              AI &amp; <span className="italic">RAG</span> applications
            </h2>
          </div>

          <div className="space-y-3.5">
            {aiProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => opts.onSelectProject(project)}
                className="group w-full rounded-[3px] border border-border bg-surface/85 p-3.5 text-left transition-colors hover:border-accent cursor-pointer"
              >
                <ProjectVisual projectId={project.id} />
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-[19px] leading-snug text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-subtle group-hover:text-accent" />
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1 border-t border-border/70 pt-2">
                  {project.tags.slice(0, 5).map((tag) => (
                    <TechIconChip key={tag} name={tag} />
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      ),
      right: (
        <div className="flex h-full flex-col justify-between space-y-4">
          <div className="border-b border-border pb-3">
            <PageKicker tone="rust">Chapter I · Continued</PageKicker>
            <h2 className="mt-1 font-serif text-3xl text-foreground">
              End-to-end <span className="italic">analytics</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => opts.onSelectProject(mlProject)}
            className="group w-full rounded-[3px] border border-border bg-surface/85 p-4 text-left transition-colors hover:border-secondary cursor-pointer"
          >
            <ProjectVisual projectId={mlProject.id} />
            <div className="mt-3.5 flex items-start justify-between gap-2">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-secondary">
                  DUCAT Capstone · 2026
                </div>
                <h3 className="mt-1 font-serif text-2xl leading-snug text-foreground">
                  {mlProject.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {mlProject.summary}
                </p>
              </div>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-subtle group-hover:text-secondary" />
            </div>
            <ul className="mt-3.5 space-y-1.5 border-t border-border/70 pt-3">
              {mlProject.highlights.slice(0, 3).map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-[11.5px] text-muted"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
              {mlProject.tags.slice(0, 6).map((tag) => (
                <TechBadge key={tag} name={tag} size="sm" />
              ))}
            </div>
          </button>

          <p className="font-mono text-[10px] text-subtle">
            Click any project plate to open its full case study.
          </p>
        </div>
      ),
    },
    {
      id: "experience",
      chapterLabel: "Chapter II",
      shortTitle: "Field Notes",
      leftFolio: "03",
      rightFolio: "04",
      leftTitle: "SciAstra Operations",
      rightTitle: "Scope & Impact",
      left: (
        <div className="flex h-full flex-col justify-between">
          <div>
            <PageKicker tone="earth">Chapter II · Field Notes</PageKicker>
            <h2 className="mt-2 font-serif text-4xl leading-tight text-foreground">
              {exp.role}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-secondary">
              <Briefcase className="h-3.5 w-3.5" />
              <span>{exp.company}</span>
              <span className="text-subtle">· {exp.location}</span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-subtle">
              {exp.period}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {exp.responsibilities}
            </p>
          </div>

          <div className="mt-6 space-y-3.5 rounded-[3px] border border-border bg-surface/85 p-4">
            {[
              {
                icon: Users,
                label: "Cross-functional stakeholders",
                value: "20+",
                width: "86%",
              },
              {
                icon: PenTool,
                label: "Scientific illustrations & diagrams",
                value: "100+",
                width: "94%",
              },
              {
                icon: FileText,
                label: "LaTeX publishing standardization",
                value: "18 mo",
                width: "80%",
              },
            ].map((bar) => {
              const Icon = bar.icon;
              return (
                <div key={bar.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 text-muted">
                      <Icon className="h-3.5 w-3.5 text-accent" />
                      {bar.label}
                    </span>
                    <span className="font-serif text-xl text-foreground">
                      {bar.value}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-secondary"
                      style={{ width: bar.width }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ),
      right: (
        <div className="flex h-full flex-col justify-between space-y-4">
          <div className="border-b border-border pb-3">
            <PageKicker tone="rust">Chapter II · Continued</PageKicker>
            <h2 className="mt-1 font-serif text-3xl text-foreground">
              Production <span className="italic">discipline</span>
            </h2>
          </div>

          <div>
            <div className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
              Deliverables Managed
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                "Textbooks & Mock Books",
                "Online Test Series",
                "Question Banks & DPPs",
                "Partner Resources",
                "LaTeX Documentation",
                "Team Training & QA",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-[3px] border border-border bg-surface/85 px-3 py-2 text-xs text-foreground/90"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[3px] border border-border bg-surface/85 p-4">
            <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              Key Contributions
            </div>
            <p className="text-xs leading-relaxed text-muted">
              {exp.contributions}
            </p>
          </div>

          <div className="rounded-[3px] border border-border bg-surface/85 p-4">
            <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
              Core Takeaway
            </div>
            <p className="text-xs leading-relaxed text-muted">
              {exp.keyLearning}
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "papers-toolkit",
      chapterLabel: "Chapter III",
      shortTitle: "Papers & Toolkit",
      leftFolio: "05",
      rightFolio: "06",
      leftTitle: "Technical Papers",
      rightTitle: "Craft & Toolkit",
      left: (
        <div className="space-y-3.5">
          <div className="border-b border-border pb-3">
            <PageKicker tone="earth">Chapter III · Research</PageKicker>
            <h2 className="mt-1 font-serif text-3xl text-foreground">
              Peer-reviewed <span className="italic">papers</span>
            </h2>
          </div>
          <div className="space-y-2.5">
            {PUBLICATIONS.filter((p) => p.type !== "Book").map((pub) => (
              <CitationRow key={pub.id} pub={pub} />
            ))}
          </div>
        </div>
      ),
      right: (
        <div className="space-y-3.5">
          <div className="border-b border-border pb-3">
            <PageKicker tone="rust">Chapter III · Capabilities</PageKicker>
            <h2 className="mt-1 font-serif text-3xl text-foreground">
              Technical <span className="italic">toolkit</span>
            </h2>
          </div>

          <div className="space-y-2.5">
            {SKILL_GROUPS.slice(0, 5).map((group) => (
              <div
                key={group.title}
                className="rounded-[3px] border border-border bg-surface/80 p-3"
              >
                <div className="mb-2 font-mono text-[9.5px] uppercase tracking-[0.15em] text-subtle">
                  {group.title}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <TechBadge key={skill} name={skill} size="sm" />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[3px] border border-border bg-surface/85 p-3">
            <div className="mb-1 flex items-center justify-between font-mono text-[9.5px]">
              <span className="inline-flex items-center gap-1 text-secondary">
                <Award className="h-3 w-3" />
                DUCAT Institute
              </span>
              <span className="text-subtle">2026 – Present</span>
            </div>
            <div className="font-serif text-base text-foreground">
              {CERTIFICATIONS[0].title}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "colophon",
      chapterLabel: "Colophon",
      shortTitle: "Contact",
      leftFolio: "07",
      rightFolio: "08",
      leftTitle: "Education & Links",
      rightTitle: "Correspondence",
      left: (
        <div className="flex h-full flex-col justify-between py-1">
          <div className="space-y-4">
            <div>
              <PageKicker tone="earth">Colophon · Credentials</PageKicker>
              <h2 className="mt-1.5 font-serif text-3xl text-foreground">
                Academic <span className="italic">foundation</span>
              </h2>
            </div>

            <div className="rounded-[3px] border border-border bg-surface/85 p-4">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
                <span className="inline-flex items-center gap-1.5 text-secondary">
                  <GraduationCap className="h-3.5 w-3.5" />
                  B.Tech. · CSE
                </span>
                <span className="text-subtle">
                  {PROFILE.education.period}
                </span>
              </div>
              <h3 className="font-serif text-xl leading-snug text-foreground">
                {PROFILE.education.institution}
              </h3>
              <p className="mt-1 text-xs text-muted">
                {PROFILE.education.affiliation}
              </p>
            </div>

            <div className="rounded-[3px] border border-border bg-surface/85 p-4">
              <div className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                Also Published
              </div>
              <h3 className="font-serif text-xl text-foreground">
                How to Explain Time Travel to Your Grandkids?
              </h3>
              <p className="mt-1 text-xs text-muted">
                Book · Double9 Books Publishing · 2024
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 border-t border-border pt-4">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-[2px] border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-foreground hover:border-secondary hover:text-secondary"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-[2px] border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-foreground hover:border-accent hover:text-accent"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.cvPath}
              download
              className="inline-flex items-center justify-center gap-1.5 rounded-[2px] bg-secondary px-3 py-2 text-xs font-medium text-accent-contrast hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" />
              CV PDF
            </a>
            <a
              href={PROFILE.portfolioPdfPath}
              download
              className="inline-flex items-center justify-center gap-1.5 rounded-[2px] border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-foreground hover:border-accent hover:text-accent"
            >
              <FileText className="h-3.5 w-3.5" />
              Portfolio PDF
            </a>
          </div>
        </div>
      ),
      right: (
        <div className="flex h-full flex-col justify-between py-1">
          <div className="border-b border-border pb-3">
            <PageKicker tone="rust">Colophon · Write</PageKicker>
            <h2 className="mt-1 font-serif text-3xl text-foreground">
              Get in <span className="italic">touch</span>
            </h2>
            <p className="mt-1 text-xs text-muted">
              Open to AI / ML, Data Analytics, and Technical Operations roles.
            </p>
          </div>
          <ContactLetterForm />
        </div>
      ),
    },
  ];
}

/* -------------------------------------------------------------------------- */
/*                       GENERAL / READER'S SPREADS                           */
/* -------------------------------------------------------------------------- */
export function buildReaderSpreads(opts: {
  journalPosts: JournalPost[];
  activeJournalSlug: string | null;
  onSelectJournal: (slug: string) => void;
  goToSpread: (index: number, side?: "left" | "right") => void;
}): BookSpread[] {
  const activePost =
    opts.journalPosts.find((p) => p.slug === opts.activeJournalSlug) ??
    opts.journalPosts[0] ??
    null;

  return [
    {
      id: "cover",
      chapterLabel: "Front Matter",
      shortTitle: "Cover",
      leftFolio: "i",
      rightFolio: "ii",
      leftTitle: "Epigraph",
      rightTitle: "Siddharth Rana",
      left: (
        <div className="flex h-full flex-col justify-between py-3">
          <div>
            <PageKicker tone="rust">To Become · Volume II</PageKicker>
            <h2 className="mt-3 font-serif text-4xl leading-[1.08] text-foreground">
              Reader&apos;s <span className="italic text-accent">Edition</span>
            </h2>
          </div>

          <blockquote className="my-6 border-l-2 border-accent/60 pl-4 font-serif text-2xl italic leading-snug text-foreground/90">
            &ldquo;Good engineering, like good writing, turns complexity into
            something you can hold in one hand.&rdquo;
          </blockquote>

          <div className="space-y-3 border-t border-border pt-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
              Inside This Volume
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              {[
                { label: "01 · How It Started", spread: 1 },
                { label: "02 · Ideas & Book #2", spread: 2 },
                { label: "03 · The Journal", spread: 3 },
                { label: "04 · Library & Mail", spread: 4 },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => opts.goToSpread(item.spread, "left")}
                  className="flex items-center justify-between border-b border-border/60 py-1 text-left text-muted transition-colors hover:text-accent cursor-pointer"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3 w-3 opacity-60" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
      right: (
        <div className="flex h-full flex-col justify-between py-1">
          <div className="flex items-center justify-between">
            <PageKicker tone="rust">Plate 01 · Speaking</PageKicker>
            <span className="font-mono text-[10px] text-subtle">
              Author &amp; Researcher
            </span>
          </div>

          <div className="mx-auto my-3 w-full max-w-[380px] overflow-hidden rounded-[3px] border border-border-strong bg-surface p-1.5">
            <div className="relative aspect-[1043/906] w-full overflow-hidden rounded-[2px] border border-border bg-[#e8e1d5]">
              <Image
                src={withBasePath("/images/sr-general.jpg")}
                alt="Siddharth Rana, Reader's Edition portrait"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <div>
              <h1 className="font-serif text-3xl leading-none text-foreground">
                Siddharth <span className="italic">Rana</span>
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Stories, philosophies, my finished 2nd book{" "}
                <em className="text-foreground">Almost Real</em>, and a live
                notebook of ideas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => opts.goToSpread(1, "left")}
              className="inline-flex items-center gap-1.5 rounded-[2px] bg-accent px-4 py-2 text-xs font-medium text-accent-contrast hover:bg-[var(--accent-hover)] cursor-pointer"
            >
              Turn to Chapter I
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ),
    },
    {
      id: "origin",
      chapterLabel: "Chapter I",
      shortTitle: "Origin",
      leftFolio: "01",
      rightFolio: "02",
      leftTitle: "How It Started",
      rightTitle: "Turning Points",
      left: (
        <div className="flex h-full flex-col justify-between py-2">
          <div className="space-y-4">
            <PageKicker tone="rust">Chapter I · Origin</PageKicker>
            <h2 className="font-serif text-4xl leading-[1.06] text-foreground">
              From questions about{" "}
              <span className="italic text-accent">time</span> to building
              systems
            </h2>
            <p className="text-[15px] leading-[1.8] text-foreground/90 first-letter:float-left first-letter:mr-2.5 first-letter:font-serif first-letter:text-5xl first-letter:leading-[0.82] first-letter:text-accent">
              It never started as a neat career diagram. It started with
              stubborn curiosity about how the universe keeps time, how minds
              interpret reality, and how code turns abstract questions into
              working tools.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              That instinct carried me from late-night physics essays into
              peer-reviewed quantum computing papers, academic publishing at
              SciAstra, and hands-on AI &amp; data analytics work.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
            {PROFILE.interests.slice(0, 6).map((item) => (
              <span
                key={item}
                className="rounded-[2px] border border-border bg-surface px-2.5 py-1 text-[11px] text-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ),
      right: (
        <div className="space-y-3">
          <div className="border-b border-border pb-3">
            <PageKicker tone="earth">Chapter I · Timeline</PageKicker>
            <h2 className="mt-1 font-serif text-3xl text-foreground">
              Turning <span className="italic">points</span>
            </h2>
          </div>

          <div className="relative space-y-3 border-l-2 border-accent/35 pl-5">
            {[
              {
                year: "2021",
                title: "Curiosity Meets Computation",
                text: "Began B.Tech. CSE while diving deep into astrophysics, cosmology, and theoretical time travel.",
              },
              {
                year: "2022",
                title: "First Research Article",
                text: "Published The True Side of Time Travel in NeuroQuantology, turning raw ideas into formal inquiry.",
              },
              {
                year: "2024",
                title: "First Book & SciAstra",
                text: "Released How to Explain Time Travel to Your Grandkids? with Double9 Books and joined SciAstra.",
              },
              {
                year: "2025–26",
                title: "AI Systems & Book #2",
                text: "Completed my second book manuscript, Almost Real: When Mind Questions Itself, now awaiting publication.",
              },
            ].map((step) => (
              <div
                key={step.year}
                className="relative rounded-[3px] border border-border bg-surface/85 p-3"
              >
                <span className="absolute top-4 -left-[25px] h-2 w-2 rounded-full border-2 border-[var(--paper)] bg-accent" />
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  {step.year}
                </div>
                <h3 className="mt-0.5 font-serif text-xl text-foreground">
                  {step.title}
                </h3>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "philosophy-currently",
      chapterLabel: "Chapter II",
      shortTitle: "Ideas & Book #2",
      leftFolio: "03",
      rightFolio: "04",
      leftTitle: "Philosophies",
      rightTitle: "Currently",
      left: (
        <div className="space-y-3.5">
          <div className="border-b border-border pb-3">
            <PageKicker tone="rust">Chapter II · Worldview</PageKicker>
            <h2 className="mt-1 font-serif text-3xl text-foreground">
              Principles I <span className="italic">return to</span>
            </h2>
          </div>

          <div className="grid gap-3">
            {[
              {
                icon: Lightbulb,
                title: "Questions Outlive Answers",
                quote:
                  "A sharp question stays alive longer than a borrowed answer.",
              },
              {
                icon: Compass,
                title: "Clarity Is Respect",
                quote:
                  "Making the complex legible without flattening what makes it true.",
              },
              {
                icon: Sparkles,
                title: "Mind Meets System",
                quote:
                  "Memory compresses the past; attention writes the next page.",
              },
              {
                icon: Flame,
                title: "Range Over Narrow Labels",
                quote:
                  "You don't have to pick between being analytical and being poetic.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-[3px] border border-border bg-surface/85 p-3"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] bg-accent-soft text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg leading-snug text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 font-serif text-sm italic text-muted">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ),
      right: (
        <div className="flex h-full flex-col justify-between space-y-4">
          <div className="rounded-[3px] border border-accent/45 bg-surface/90 p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className="inline-flex items-center gap-1 rounded-[2px] bg-accent-soft px-2 py-0.5 text-accent">
                <Feather className="h-3 w-3" />
                2nd Book · Manuscript Complete
              </span>
              <span className="rounded-[2px] bg-secondary-soft px-2 py-0.5 text-secondary">
                Awaiting Publication
              </span>
            </div>
            <h2 className="font-serif text-4xl leading-none text-foreground">
              Almost Real
            </h2>
            <p className="mt-1 font-serif text-xl italic text-accent">
              When Mind Questions Itself
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Where my first book looked outward at spacetime and theoretical
              time travel, <em>Almost Real</em> turns inward, examining
              perception, doubt, and the quiet moments when the mind begins to
              question its own reality.
            </p>
          </div>

          <div className="rounded-[3px] border border-border bg-surface/80 p-4">
            <div className="mb-1 flex items-center justify-between font-mono text-[10px]">
              <span className="inline-flex items-center gap-1 text-accent">
                <BookOpen className="h-3 w-3" />
                First Book · 2024
              </span>
              <span className="text-subtle">Double9 Books</span>
            </div>
            <h3 className="font-serif text-xl text-foreground">
              How to Explain Time Travel to Your Grandkids?
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Published introduction to 4D spacetime and time-travel physics for
              readers of any age.
            </p>
          </div>

          <button
            type="button"
            onClick={() => opts.goToSpread(3, "left")}
            className="inline-flex w-fit items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent hover:underline cursor-pointer"
          >
            Read notes in The Journal
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
    {
      id: "journal",
      chapterLabel: "Chapter III",
      shortTitle: "Journal",
      leftFolio: "05",
      rightFolio: "06",
      leftTitle: "The Journal",
      rightTitle: activePost ? activePost.title : "Selected Entry",
      left: (
        <div className="space-y-3.5">
          <div className="border-b border-border pb-3">
            <PageKicker tone="rust">Chapter III · Live Notebook</PageKicker>
            <h2 className="mt-1 font-serif text-3xl text-foreground">
              Notes &amp; <span className="italic">hypotheses</span>
            </h2>
            <p className="mt-1 text-[11.5px] text-muted">
              Select any entry below to read it on the opposite page.
            </p>
          </div>

          <div className="space-y-2.5">
            {opts.journalPosts.map((post) => {
              const selected = activePost?.slug === post.slug;
              return (
                <button
                  key={post.slug}
                  type="button"
                  onClick={() => opts.onSelectJournal(post.slug)}
                  className={`w-full rounded-[3px] border p-3.5 text-left transition-colors cursor-pointer ${
                    selected
                      ? "border-accent bg-accent-soft/75"
                      : "border-border bg-surface/80 hover:border-border-strong"
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between font-mono text-[9.5px]">
                    <span className="uppercase tracking-[0.14em] text-accent">
                      {post.category}
                    </span>
                    <span className="text-subtle">{post.date}</span>
                  </div>
                  <h3 className="font-serif text-xl leading-snug text-foreground">
                    {post.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                  <div className="mt-2 inline-flex items-center gap-1 font-mono text-[9.5px] text-subtle">
                    <Clock className="h-2.5 w-2.5" />
                    {post.readTime}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ),
      right: activePost ? (
        <article className="space-y-3">
          <div className="border-b border-border pb-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-accent">
              <span>{activePost.category}</span>
              <span className="text-subtle">·</span>
              <span className="inline-flex items-center gap-1 text-subtle">
                <Calendar className="h-2.5 w-2.5" />
                {activePost.date}
              </span>
            </div>
            <h2 className="mt-1.5 font-serif text-3xl leading-tight text-foreground">
              {activePost.title}
            </h2>
          </div>

          {activePost.image && (
            <figure className="overflow-hidden rounded-[3px] border border-border bg-surface p-1.5">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="max-h-40 w-full rounded-[2px] object-cover"
              />
              {activePost.imageCaption && (
                <figcaption className="pt-1.5 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
                  {activePost.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div
            className="prose-sm text-[13.5px] leading-relaxed text-foreground/90"
            dangerouslySetInnerHTML={{ __html: activePost.contentHtml }}
          />
        </article>
      ) : (
        <div className="flex h-full items-center justify-center text-sm text-muted">
          Add Markdown files inside <code>content/journal/</code> to publish
          notes here.
        </div>
      ),
    },
    {
      id: "library-colophon",
      chapterLabel: "Colophon",
      shortTitle: "Library & Mail",
      leftFolio: "07",
      rightFolio: "08",
      leftTitle: "Published Library",
      rightTitle: "Write a Letter",
      left: (
        <div className="space-y-3">
          <div className="border-b border-border pb-3">
            <PageKicker tone="rust">Chapter IV · Library</PageKicker>
            <h2 className="mt-1 font-serif text-3xl text-foreground">
              Published <span className="italic">works</span>
            </h2>
          </div>
          <div className="space-y-2.5">
            {PUBLICATIONS.map((pub) => (
              <CitationRow key={pub.id} pub={pub} />
            ))}
          </div>
        </div>
      ),
      right: (
        <div className="flex h-full flex-col justify-between py-1">
          <div className="border-b border-border pb-3">
            <PageKicker tone="earth">Colophon · Correspondence</PageKicker>
            <h2 className="mt-1 font-serif text-3xl text-foreground">
              Write a <span className="italic">letter</span>
            </h2>
            <p className="mt-1 text-xs text-muted">
              Always happy to talk about books, ideas, research, or interesting
              collaborations.
            </p>
          </div>
          <ContactLetterForm />
          <div className="flex items-center gap-2 border-t border-border pt-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-[2px] border border-border-strong bg-surface py-2 text-xs text-foreground hover:border-secondary hover:text-secondary"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-[2px] border border-border-strong bg-surface py-2 text-xs text-foreground hover:border-accent hover:text-accent"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>
      ),
    },
  ];
}
