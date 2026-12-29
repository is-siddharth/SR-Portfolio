"use client";

import { useState } from "react";
import { BookOpen, Check, Copy, ExternalLink } from "lucide-react";
import { PUBLICATIONS } from "@/data/portfolio";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

const PUB_FILTERS = [
  "All",
  "Books & Chapters",
  "Journal Articles",
  "Conference",
] as const;

export function Publications() {
  const [filter, setFilter] = useState<(typeof PUB_FILTERS)[number]>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visiblePublications = PUBLICATIONS.filter((pub) => {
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
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="publications"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-8"
    >
      <SectionHeading
        index="04"
        eyebrow="Publications"
        title="Books & peer-reviewed research"
        description="Selected authorship across quantum computing, quantum entanglement, and theoretical foundations of time travel."
      />

      <FadeIn className="mb-10 flex flex-wrap gap-2">
        {PUB_FILTERS.map((item) => {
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

      <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
        {visiblePublications.map((pub, index) => (
          <FadeIn
            key={pub.id}
            delay={index * 0.05}
            className="flex flex-col gap-5 p-6 transition-colors hover:bg-surface-hover sm:flex-row sm:items-start sm:justify-between sm:p-7"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent-soft px-2.5 py-0.5 text-accent">
                  <BookOpen className="h-3 w-3" />
                  {pub.type}
                </span>
                <span className="text-subtle">{pub.year}</span>
              </div>

              <h3 className="font-serif text-2xl leading-snug text-foreground">
                {pub.title}
              </h3>

              <p className="text-sm text-muted">{pub.venue}</p>

              {pub.doi && (
                <p className="font-mono text-xs text-subtle">
                  DOI:{" "}
                  <a
                    href={`https://doi.org/${pub.doi}`}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {pub.doi}
                  </a>
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy(pub.id, pub.citation)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-3.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-border-strong hover:text-foreground cursor-pointer"
              >
                {copiedId === pub.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Cite
                  </>
                )}
              </button>

              {pub.doi && (
                <a
                  href={`https://doi.org/${pub.doi}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-3.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  DOI
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
