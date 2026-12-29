"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  PenTool,
  Phone,
  Send,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  SKILL_GROUPS,
  type BookChapterMeta,
  type Project,
} from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { withBasePath } from "@/lib/assetPath";
import { ProjectVisual } from "./ProjectVisual";
import { TechBadge, TechIconChip } from "./TechIcon";

interface ChapterNavProps {
  goTo: (index: number) => void;
  edition?: "recruiter" | "reader";
  chapters?: BookChapterMeta[];
}

/* -------------------------------------------------------------------------- */
/*                      0. COVER / EDITORIAL HERO SPREAD                      */
/* -------------------------------------------------------------------------- */
export function CoverPage({ goTo, edition = "recruiter" }: ChapterNavProps) {
  const isReader = edition === "reader";

  return (
    <div className="grid min-h-[520px] items-center gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left column — Author Hero */}
      <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] ${
              isReader
                ? "border-accent/35 bg-accent-soft text-accent"
                : "border-secondary/35 bg-secondary-soft text-secondary"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isReader ? "bg-accent" : "bg-secondary"
              }`}
            />
            {isReader ? "Reader's Edition" : "Technical Edition"}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
            {PROFILE.editionMeta}
          </span>
        </div>

        <div>
          <h1 className="font-serif text-[clamp(3.1rem,6.4vw,5.4rem)] leading-[0.94] tracking-[-0.025em] text-foreground">
            Siddharth <span className="italic text-accent">Rana</span>
          </h1>
          <p className="mt-3 font-serif text-xl italic text-foreground/75 sm:text-2xl">
            {isReader
              ? "Author of Two Books · Curious Mind & Researcher"
              : PROFILE.editionTitle}
          </p>
        </div>

        <p className="max-w-lg text-sm leading-relaxed text-muted sm:text-[15px]">
          {isReader
            ? "A personal monograph of how it started, the philosophies behind my work, my finished 2nd book Almost Real, and a living journal of ideas."
            : PROFILE.heroSummary}
        </p>

        {/* Visual compact metric pills */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {(isReader
            ? [
                { value: "2", label: "Books written" },
                { value: "5", label: "Published works" },
                { value: "Live", label: "Journal notes" },
                { value: "2026", label: "Almost Real" },
              ]
            : PROFILE.quickMetrics
          ).map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-border bg-surface/85 px-3 py-2.5"
            >
              <div className="font-serif text-2xl leading-none text-accent">
                {m.value}
              </div>
              <div className="mt-1 font-mono text-[10px] leading-tight text-muted">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => goTo(1)}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-contrast shadow-sm transition-opacity hover:opacity-90 cursor-pointer"
          >
            Open the Book
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href={PROFILE.cvPath}
            download
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>
          <div className="flex items-center gap-1.5 pl-1">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted hover:border-accent hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted hover:border-accent hover:text-accent"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Right column — Framed Personal Snapshot Portrait Plate */}
      <div className="flex flex-col items-center lg:col-span-5">
        <div className="relative w-full max-w-[360px] overflow-hidden rounded-2xl border border-border-strong bg-surface p-2.5 shadow-xl">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border bg-desk/50">
            <Image
              src={withBasePath(
                isReader ? "/images/sr-general.jpg" : "/images/sr-technical.png"
              )}
              alt={
                isReader
                  ? "Siddharth Rana — Reader's Edition Portrait"
                  : "Siddharth Rana — Technical Edition Portrait"
              }
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 360px"
              className={`object-cover ${
                isReader ? "object-[72%_24%]" : "object-top"
              }`}
            />
          </div>
          <div className="flex items-center justify-between px-2 pt-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
            <span>Plate 01</span>
            <span>
              {isReader ? "Reader's Edition" : "Technical Edition"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                           1. TABLE OF CONTENTS                             */
/* -------------------------------------------------------------------------- */
export function ContentsPage({ goTo, chapters = [] }: ChapterNavProps) {
  return (
    <div className="grid h-full items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="space-y-5 lg:col-span-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
          Front Matter · Folio ii
        </p>
        <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          Table of <span className="italic text-accent">Contents</span>
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          Choose any chapter to jump directly, or turn pages one by one using
          the navigation bar, edge arrows, or keyboard keys.
        </p>

        <blockquote className="mt-6 border-l-2 border-accent/60 pl-4 font-serif text-lg italic leading-relaxed text-foreground/80">
          &ldquo;Good engineering, like good writing, turns complexity into
          something you can hold in one hand.&rdquo;
        </blockquote>
      </div>

      <div className="lg:col-span-7">
        <ol className="space-y-2.5">
          {chapters.slice(2).map((chapter, idx) => (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => goTo(idx + 2)}
                className="group w-full rounded-xl border border-transparent px-3.5 py-2.5 text-left transition-colors hover:border-border hover:bg-surface/80 cursor-pointer"
              >
                <div className="flex items-baseline">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    {chapter.label}
                  </span>
                  <span className="ml-3 font-serif text-2xl text-foreground transition-colors group-hover:text-accent">
                    {chapter.title}
                  </span>
                  <span className="toc-leader" />
                  <span className="font-mono text-[11px] text-subtle">
                    p. {chapter.folio}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted">{chapter.subtitle}</p>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                          2. CHAPTER I · PROLOGUE                           */
/* -------------------------------------------------------------------------- */
export function ProloguePage() {
  const pillars = [
    {
      icon: Sparkles,
      title: "AI & RAG Systems",
      detail: "Python, FAISS, LLM APIs & Scikit-learn",
    },
    {
      icon: Layers,
      title: "Data & BI Pipelines",
      detail: "PostgreSQL, Power BI & 20K+ row analyses",
    },
    {
      icon: Users,
      title: "Operations Scale",
      detail: "20+ stakeholders & 100+ diagrams at SciAstra",
    },
    {
      icon: BookOpen,
      title: "Published Research",
      detail: "Book author, Elsevier & IEEE contributor",
    },
  ];

  return (
    <div className="grid h-full gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="space-y-6 lg:col-span-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            Chapter I · Prologue
          </p>
          <h2 className="mt-2 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            Author, analyst &amp; <span className="italic">builder</span>
          </h2>
        </div>

        <p className="text-[15px] leading-[1.75] text-foreground/85 first-letter:float-left first-letter:mr-2.5 first-letter:font-serif first-letter:text-5xl first-letter:leading-[0.82] first-letter:text-accent">
          I am a Computer Science &amp; Engineering graduate (B.Tech., 2025)
          working across AI/ML, Data Analytics, and Technical Operations —
          turning messy data and ambiguous workflows into clear, structured
          systems.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-3 rounded-xl border border-border bg-surface p-3.5"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-foreground">
                    {pillar.title}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-muted">
                    {pillar.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-center gap-6 lg:col-span-6">
        {/* Education card */}
        <div className="rounded-2xl border border-border bg-surface p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-secondary">
              <GraduationCap className="h-4 w-4" />
              Education
            </span>
            <span className="rounded-full bg-background px-2.5 py-0.5 font-mono text-[10px] text-subtle">
              {PROFILE.education.period}
            </span>
          </div>
          <h3 className="font-serif text-2xl leading-snug text-foreground">
            {PROFILE.education.degree}
          </h3>
          <p className="mt-2 text-xs font-medium text-muted">
            {PROFILE.education.institution}
          </p>
          <p className="mt-0.5 text-[11px] text-subtle">
            {PROFILE.education.affiliation}
          </p>
        </div>

        {/* Core tools quick-glance icon bar */}
        <div>
          <h3 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
            Signature Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              "Python",
              "SQL",
              "PostgreSQL",
              "Power BI",
              "Scikit-learn",
              "FAISS",
              "Streamlit",
              "LaTeX",
            ].map((tech) => (
              <TechBadge key={tech} name={tech} size="sm" />
            ))}
          </div>
        </div>

        {/* Interests */}
        <div>
          <h3 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
            Curiosities
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {PROFILE.interests.slice(0, 7).map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-border bg-surface/60 px-2.5 py-1 text-[11px] text-muted"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                       3. CHAPTER II · SELECTED WORKS                       */
/* -------------------------------------------------------------------------- */
const PROJECT_FILTERS = ["All", "AI & RAG", "Analytics & ML"] as const;

export function ProjectsPage() {
  const [filter, setFilter] =
    useState<(typeof PROJECT_FILTERS)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            Chapter II · Selected Works
          </p>
          <h2 className="mt-1.5 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            Applied AI &amp; <span className="italic">analytics</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PROJECT_FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                filter === item
                  ? "border-accent bg-accent text-accent-contrast"
                  : "border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setSelected(project)}
            className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/55 hover:bg-surface-hover cursor-pointer"
          >
            <div className="space-y-3.5">
              {/* Crisp bespoke SVG/data-viz visual plate */}
              <ProjectVisual projectId={project.id} />

              <div className="px-1">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
                    {project.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </div>

                <h3 className="font-serif text-[22px] leading-snug text-foreground">
                  {project.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                  {project.summary}
                </p>
              </div>
            </div>

            {/* Colored tech icon chips instead of plain text lists */}
            <div className="mt-4 flex items-center justify-between border-t border-border px-1 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 5).map((tag) => (
                  <TechIconChip key={tag} name={tag} />
                ))}
              </div>
              <span className="font-mono text-[10px] text-subtle group-hover:text-accent">
                Read →
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="book-scroll relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-strong bg-background p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-muted hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  {selected.category} · {selected.year}
                </div>
                <h3 className="mt-1.5 font-serif text-3xl leading-tight text-foreground">
                  {selected.title}
                </h3>
              </div>

              <div className="mt-5">
                <ProjectVisual projectId={selected.id} />
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div>
                  <h4 className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    What it is
                  </h4>
                  <p className="leading-relaxed text-foreground/85">
                    {selected.whatItIs}
                  </p>
                </div>
                <div>
                  <h4 className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    What I did
                  </h4>
                  <p className="leading-relaxed text-foreground/85">
                    {selected.whatIDid}
                  </p>
                </div>
                <div>
                  <h4 className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    What I achieved
                  </h4>
                  <p className="leading-relaxed text-foreground/85">
                    {selected.whatIAchieved}
                  </p>
                </div>

                <ul className="space-y-2 border-t border-border pt-4">
                  {selected.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-xs text-muted"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                  {selected.tags.map((tag) => (
                    <TechBadge key={tag} name={tag} size="sm" />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                         4. CHAPTER III · FIELD NOTES                       */
/* -------------------------------------------------------------------------- */
export function ExperiencePage() {
  const item = EXPERIENCE[0];

  const impactBars = [
    {
      icon: Users,
      value: "20+",
      label: "Cross-functional stakeholders",
      width: "86%",
    },
    {
      icon: PenTool,
      value: "100+",
      label: "Scientific illustrations & diagrams",
      width: "95%",
    },
    {
      icon: FileText,
      value: "LaTeX",
      label: "Standardized publishing pipelines",
      width: "82%",
    },
  ];

  const scopes = [
    "Textbooks & Mock Books",
    "Online Test Series",
    "Question Banks & DPPs",
    "Presentations & Partner Content",
    "LaTeX Documentation",
    "Team Training & QA",
  ];

  return (
    <div className="grid h-full items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="space-y-5 lg:col-span-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            Chapter III · Field Notes
          </p>
          <h2 className="mt-2 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            {item.role}
          </h2>
          <div className="mt-3 space-y-1">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-secondary">
              <Briefcase className="h-3.5 w-3.5" />
              <span>{item.company}</span>
              <span className="text-subtle">· {item.location}</span>
            </div>
            <p className="font-mono text-xs text-subtle">{item.period}</p>
          </div>
        </div>

        {/* Visual impact bars */}
        <div className="space-y-4 rounded-2xl border border-border bg-surface p-5">
          {impactBars.map((bar) => {
            const Icon = bar.icon;
            return (
              <div key={bar.label} className="space-y-1.5">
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
                    className="h-full rounded-full bg-accent"
                    style={{ width: bar.width }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-5 lg:col-span-7">
        <div className="rounded-2xl border border-border bg-surface p-5">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            Production Scope
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {scopes.map((scope) => (
              <div
                key={scope}
                className="flex items-center gap-2 rounded-lg border border-border bg-background/75 px-3 py-2 text-xs text-foreground/85"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                <span className="leading-snug">{scope}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              Key Contributions
            </h3>
            <p className="text-xs leading-relaxed text-muted">
              {item.contributions}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-5">
            <h3 className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
              Core Takeaway
            </h3>
            <p className="text-xs leading-relaxed text-muted">
              {item.keyLearning}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                       5. CHAPTER IV · BIBLIOGRAPHY                         */
/* -------------------------------------------------------------------------- */
const PUB_FILTERS = [
  "All",
  "Books & Chapters",
  "Journal Articles",
  "Conference",
] as const;

export function BibliographyPage() {
  const [filter, setFilter] = useState<(typeof PUB_FILTERS)[number]>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible = PUBLICATIONS.filter((pub) => {
    if (filter === "All") return true;
    if (filter === "Books & Chapters") {
      return pub.type === "Book" || pub.type === "Book Chapter";
    }
    if (filter === "Journal Articles") return pub.type === "Journal Article";
    return pub.type === "Conference Paper";
  });

  const handleCopy = async (id: string, citation: string) => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            Chapter IV · Bibliography
          </p>
          <h2 className="mt-1.5 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            Published <span className="italic">library</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PUB_FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                filter === item
                  ? "border-accent bg-accent text-accent-contrast"
                  : "border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Visual bookshelf spine cards */}
      <div className="grid gap-3.5 md:grid-cols-2">
        {visible.map((pub) => {
          const isBook = pub.type === "Book" || pub.type === "Book Chapter";
          return (
            <div
              key={pub.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
              style={{
                borderLeftWidth: "4px",
                borderLeftColor: isBook ? "var(--accent)" : "var(--secondary)",
              }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ${
                      isBook
                        ? "bg-accent-soft text-accent"
                        : "bg-secondary-soft text-secondary"
                    }`}
                  >
                    <BookOpen className="h-2.5 w-2.5" />
                    {pub.type}
                  </span>
                  <span className="text-subtle">{pub.year}</span>
                </div>

                <h3 className="font-serif text-xl leading-snug text-foreground">
                  {pub.title}
                </h3>

                <p className="text-[11px] text-muted">{pub.venue}</p>
              </div>

              <div className="flex items-center justify-between border-t border-border/70 pt-2.5">
                <span className="truncate pr-2 font-mono text-[10px] text-subtle">
                  {pub.doi ? `DOI: ${pub.doi}` : "Double9 Books"}
                </span>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(pub.id, pub.citation)}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-background/80 px-2.5 py-1 font-mono text-[10px] text-muted hover:text-foreground cursor-pointer"
                  >
                    {copiedId === pub.id ? (
                      <>
                        <Check className="h-3 w-3 text-secondary" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Cite
                      </>
                    )}
                  </button>
                  {pub.doi && (
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-background/80 px-2.5 py-1 font-mono text-[10px] text-muted hover:border-accent hover:text-accent"
                    >
                      DOI
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                       6. CHAPTER V · CRAFT & TRAINING                      */
/* -------------------------------------------------------------------------- */
export function CraftPage() {
  // Show visual color-coded icon groups for technical stacks
  const techGroups = SKILL_GROUPS.slice(0, 5);
  const opsSkills = SKILL_GROUPS[5];

  return (
    <div className="grid h-full gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-5 lg:col-span-7">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            Chapter V · Craft &amp; Training
          </p>
          <h2 className="mt-1.5 font-serif text-4xl leading-tight text-foreground">
            Color-coded <span className="italic">toolkit</span>
          </h2>
        </div>

        <div className="space-y-3.5">
          {techGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-border bg-surface p-3.5"
            >
              <h3 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-subtle">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <TechBadge key={skill} name={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 lg:col-span-5">
        <div className="space-y-3.5">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
            Ongoing Training · 2026
          </div>

          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-secondary">
                  <Award className="h-3.5 w-3.5" />
                  {cert.issuer}
                </span>
                <span className="font-mono text-[10px] text-subtle">
                  {cert.period}
                </span>
              </div>
              <h3 className="font-serif text-xl leading-snug text-foreground">
                {cert.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {cert.highlights[0]}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-surface p-4">
          <h3 className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-subtle">
            {opsSkills.title}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {opsSkills.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-border bg-background/75 px-2.5 py-1 text-[11px] text-muted"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                    7. COLOPHON · CORRESPONDENCE & LINKS                    */
/* -------------------------------------------------------------------------- */
export function ColophonPage() {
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
    <div className="grid h-full items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="space-y-5 lg:col-span-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            Colophon · Correspondence
          </p>
          <h2 className="mt-2 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            Write the next <span className="italic">chapter</span>
          </h2>
          <p className="mt-2 text-sm text-muted">
            Open to AI / ML, Data Analytics, and Technical Operations roles or
            research collaborations.
          </p>
        </div>

        <div className="space-y-3 rounded-xl border border-border bg-surface p-4 text-sm">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-2.5 text-foreground hover:text-accent"
            >
              <Mail className="h-4 w-4 text-accent" />
              <span className="truncate">{PROFILE.email}</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted hover:text-foreground cursor-pointer"
            >
              {copiedEmail ? (
                <Check className="h-3.5 w-3.5 text-secondary" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
          <a
            href={`tel:${PROFILE.phone}`}
            className="flex items-center gap-2.5 border-b border-border pb-2.5 text-foreground hover:text-accent"
          >
            <Phone className="h-4 w-4 text-accent" />
            {PROFILE.phone}
          </a>
          <div className="flex items-center gap-2.5 text-muted">
            <MapPin className="h-4 w-4 text-accent" />
            {PROFILE.location}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-3 py-2.5 text-xs font-medium text-foreground hover:border-accent hover:text-accent"
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-3 py-2.5 text-xs font-medium text-foreground hover:border-accent hover:text-accent"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={PROFILE.cvPath}
            download
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-xs font-medium text-accent-contrast hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" />
            CV PDF
          </a>
          <a
            href={PROFILE.portfolioPdfPath}
            download
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-2.5 text-xs font-medium text-foreground hover:border-accent hover:text-accent"
          >
            <FileText className="h-3.5 w-3.5" />
            Portfolio PDF
          </a>
        </div>
      </div>

      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-border bg-surface p-6 sm:p-7"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Send a Letter
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                Name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Sharma"
                className="w-full rounded-lg border border-border bg-background/85 px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle/70 focus:border-accent focus:outline-none"
              />
            </label>
            <label className="space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                Email
              </span>
              <input
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full rounded-lg border border-border bg-background/85 px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle/70 focus:border-accent focus:outline-none"
              />
            </label>
          </div>
          <label className="block space-y-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
              Message
            </span>
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a brief note about a role, project, or collaboration..."
              className="w-full resize-none rounded-lg border border-border bg-background/85 px-3.5 py-2.5 text-sm text-foreground placeholder:text-subtle/70 focus:border-accent focus:outline-none"
            />
          </label>
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[11px] text-subtle">
              Opens your default mail app with a pre-filled draft.
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-medium text-accent-contrast transition-opacity hover:opacity-90 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              Compose Letter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
