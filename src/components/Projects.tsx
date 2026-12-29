"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

const FILTERS = ["All", "AI & RAG", "Analytics & ML"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
      <SectionHeading
        index="02"
        eyebrow="Selected Work"
        title="Applied AI & analytics systems"
        description="Click any project to inspect the problem framing, implementation, and measured outcomes."
      />

      {/* Filter pills */}
      <FadeIn className="mb-10 flex flex-wrap gap-2">
        {FILTERS.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs tracking-wide transition-colors cursor-pointer ${
                active
                  ? "border-accent bg-accent text-accent-contrast"
                  : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
              }`}
            >
              {item}
            </button>
          );
        })}
      </FadeIn>

      <div className="grid gap-6 lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <FadeIn key={project.id} delay={index * 0.08}>
            <button
              type="button"
              onClick={() => setSelected(project)}
              className="group flex h-full w-full flex-col justify-between rounded-2xl border border-border bg-surface p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-surface-hover cursor-pointer"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    {project.category}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-contrast">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="font-serif text-2xl leading-tight text-foreground sm:text-[26px]">
                  {project.title}
                </h3>
                <p className="mt-2 font-mono text-[11px] text-subtle">
                  {project.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>
              </div>

              <div className="mt-8 space-y-5 border-t border-border pt-5">
                {project.metric && (
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif text-2xl text-accent">
                      {project.metric.value}
                    </span>
                    <span className="font-mono text-[11px] text-subtle">
                      {project.metric.label}
                    </span>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-[11px] text-subtle">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </button>
          </FadeIn>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-strong bg-surface p-6 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/60 text-muted transition-colors hover:border-border-strong hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-10">
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  <span>{selected.category}</span>
                  <span className="text-subtle">·</span>
                  <span className="text-subtle">{selected.year}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-serif text-3xl leading-tight text-foreground sm:text-4xl"
                >
                  {selected.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-muted">
                  {selected.subtitle}
                </p>
              </div>

              <div className="mt-7 space-y-6 border-t border-border pt-6">
                <div>
                  <h4 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    What it is
                  </h4>
                  <p className="text-sm leading-relaxed text-foreground/85">
                    {selected.whatItIs}
                  </p>
                </div>

                <div>
                  <h4 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    What I did
                  </h4>
                  <p className="text-sm leading-relaxed text-foreground/85">
                    {selected.whatIDid}
                  </p>
                </div>

                <div>
                  <h4 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    What I achieved
                  </h4>
                  <p className="text-sm leading-relaxed text-foreground/85">
                    {selected.whatIAchieved}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {selected.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-muted"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border pt-5">
                  <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-background/60 px-3 py-1 font-mono text-xs text-foreground/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
