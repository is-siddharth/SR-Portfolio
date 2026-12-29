"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  Feather,
  Flame,
  Lightbulb,
  Sparkles,
  X,
} from "lucide-react";
import type { JournalPost } from "@/lib/journal";

/* -------------------------------------------------------------------------- */
/*                       HOW IT ALL STARTED (ORIGIN)                          */
/* -------------------------------------------------------------------------- */
const ORIGIN_CHAPTERS = [
  {
    year: "2021",
    title: "Curiosity Meets Computation",
    text: "Started B.Tech. in Computer Science & Engineering while falling deeply down rabbit holes of astrophysics, cosmology, and the question of time.",
  },
  {
    year: "2022",
    title: "First Published Research",
    text: "Published my first research article on theoretical time travel in NeuroQuantology — discovering how exciting it is to put raw ideas into structured inquiry.",
  },
  {
    year: "2024",
    title: "First Book & Scientific Community",
    text: "Released How to Explain Time Travel to Your Grandkids? with Double9 Books, presented at IEEE IHCSP, and joined SciAstra to help build science education at scale.",
  },
  {
    year: "2025–26",
    title: "AI Systems & Book #2",
    text: "Graduated, dived deep into RAG, Machine Learning, and Data Analytics — and finished the manuscript for my second book, Almost Real: When Mind Questions Itself.",
  },
];

export function OriginPage() {
  return (
    <div className="grid h-full items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="space-y-5 lg:col-span-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
          Chapter I · How It All Started
        </p>
        <h2 className="font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          From questions about <span className="italic text-accent">time</span>{" "}
          to building minds
        </h2>
        <p className="text-[15px] leading-[1.8] text-foreground/85 first-letter:float-left first-letter:mr-2.5 first-letter:font-serif first-letter:text-5xl first-letter:leading-[0.82] first-letter:text-accent">
          It never began as a neat career diagram. It started with stubborn
          curiosity about how the universe works, how minds interpret reality,
          and how code can turn abstract ideas into something tangible.
        </p>
        <p className="text-xs leading-relaxed text-muted">
          That same instinct carried me from late-night physics essays to
          peer-reviewed quantum computing papers, academic publishing at
          SciAstra, and hands-on AI &amp; analytics engineering.
        </p>
      </div>

      <div className="lg:col-span-7">
        <div className="relative space-y-4 border-l-2 border-accent/30 pl-6">
          {ORIGIN_CHAPTERS.map((step) => (
            <div
              key={step.year}
              className="relative rounded-xl border border-border bg-surface p-4"
            >
              <span className="absolute top-5 -left-[31px] h-2.5 w-2.5 rounded-full border-2 border-background bg-accent" />
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                <span>{step.year}</span>
              </div>
              <h3 className="mt-1 font-serif text-2xl text-foreground">
                {step.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                       PHILOSOPHIES & IDEAS                                 */
/* -------------------------------------------------------------------------- */
const PHILOSOPHIES = [
  {
    icon: Lightbulb,
    title: "Questions Outlive Answers",
    quote: "A sharp question stays alive longer than a borrowed answer.",
    note: "Whether writing fiction, physics, or SQL queries, the framing shapes what you are even able to discover.",
  },
  {
    icon: Compass,
    title: "Clarity Is Respect",
    quote: "Making the complex legible without flattening what makes it true.",
    note: "Good science writing and good dashboards share the exact same ethics: honest signal, zero unnecessary noise.",
  },
  {
    icon: Sparkles,
    title: "Mind Meets System",
    quote: "Memory compresses the past; attention writes the next page.",
    note: "I'm fascinated by the overlap between how humans reason, how quantum systems behave, and how AI models retrieve context.",
  },
  {
    icon: Flame,
    title: "Range Over Narrow Labels",
    quote: "You don't have to pick between being analytical and being poetic.",
    note: "Research, operations, writing, and machine learning sharpen each other when you let them live in the same room.",
  },
];

export function PhilosophyPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
          Chapter II · Philosophies &amp; Ideas
        </p>
        <h2 className="mt-1.5 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
          Principles I keep <span className="italic">returning to</span>
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {PHILOSOPHIES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5"
            >
              <div>
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <h3 className="font-serif text-2xl text-foreground">
                  {item.title}
                </h3>
                <blockquote className="mt-2 border-l-2 border-accent/45 pl-3 font-serif text-lg italic leading-snug text-foreground/85">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <p className="mt-4 border-t border-border/70 pt-3 text-xs leading-relaxed text-muted">
                {item.note}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                  CURRENTLY WORKING ON (BOOK #2 FEATURE)                    */
/* -------------------------------------------------------------------------- */
export function CurrentlyPage() {
  return (
    <div className="grid h-full items-center gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Spotlight Book #2 */}
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden rounded-2xl border border-accent/35 bg-surface p-6 sm:p-8">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
              <Feather className="h-3 w-3" />
              Manuscript Complete · 2nd Book
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary-soft px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
              Awaiting Publication
            </span>
          </div>

          <h2 className="font-serif text-4xl leading-[1.06] text-foreground sm:text-5xl">
            Almost Real
          </h2>
          <p className="mt-1 font-serif text-2xl italic text-accent">
            When Mind Questions Itself
          </p>

          <p className="mt-5 text-sm leading-[1.8] text-foreground/85">
            My second book is officially finished and waiting to be published.
            Where my first book looked outward at spacetime and theoretical
            time travel, <em>Almost Real</em> turns inward — exploring
            perception, doubt, consciousness, and the quiet moments when the
            mind begins questioning its own reality.
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5">
            <div>
              <div className="font-serif text-2xl text-foreground">Book #2</div>
              <div className="font-mono text-[10px] text-subtle">
                Personal Series
              </div>
            </div>
            <div>
              <div className="font-serif text-2xl text-secondary">Done</div>
              <div className="font-mono text-[10px] text-subtle">
                Manuscript Status
              </div>
            </div>
            <div>
              <div className="font-serif text-2xl text-accent">Next</div>
              <div className="font-mono text-[10px] text-subtle">
                Publication
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right column: Book #1 + what else is on the desk */}
      <div className="space-y-4 lg:col-span-5">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
          Also On My Desk These Days
        </div>

        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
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
            Making 4D spacetime and time-travel physics intuitive and playful
            for readers of any age.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-4">
          <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
            Ongoing Focus
          </div>
          <ul className="space-y-2 text-xs text-muted">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              Deepening hands-on skills in RAG, LLMs, SQL &amp; predictive ML.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
              Publishing short ideas, hypotheses &amp; visual notes in the
              Journal.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              Preparing <em>Almost Real</em> for its upcoming release.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                     JOURNAL / BLOG (MARKDOWN BACKEND)                      */
/* -------------------------------------------------------------------------- */
export function JournalPage({ posts }: { posts: JournalPost[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selected, setSelected] = useState<JournalPost | null>(null);

  const categories = [
    "All",
    ...Array.from(new Set(posts.map((p) => p.category))),
  ];

  const visiblePosts =
    activeCategory === "All"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            Chapter IV · The Journal
          </p>
          <h2 className="mt-1.5 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
            Notes, ideas &amp; <span className="italic">hypotheses</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full border px-3 py-1 font-mono text-[10px] transition-colors cursor-pointer ${
                activeCategory === cat
                  ? "border-accent bg-accent text-accent-contrast"
                  : "border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {visiblePosts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border-strong bg-surface/60 p-10 text-center text-sm text-muted">
          No journal entries yet. Add a Markdown file inside{" "}
          <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs text-accent">
            content/journal/
          </code>
          .
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <button
              key={post.slug}
              type="button"
              onClick={() => setSelected(post)}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface text-left transition-all hover:-translate-y-0.5 hover:border-accent/55 hover:bg-surface-hover cursor-pointer"
            >
              <div>
                {post.image ? (
                  <div className="relative h-32 w-full overflow-hidden border-b border-border bg-[#f5efe4]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex h-20 items-end border-b border-border bg-[radial-gradient(ellipse_at_top_left,var(--accent-soft),transparent_70%)] px-4 pb-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      {post.category}
                    </span>
                  </div>
                )}

                <div className="p-4">
                  <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10px] text-subtle">
                    <span className="text-accent">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="font-serif text-xl leading-snug text-foreground">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border/70 px-4 py-2.5 font-mono text-[10px] text-subtle">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readTime}
                </span>
                <span className="inline-flex items-center gap-1 text-accent">
                  Read
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Full Essay Reader Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.article
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="book-scroll relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-strong bg-background p-6 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close journal entry"
                className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-muted hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-8">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  <span>{selected.category}</span>
                  <span className="text-subtle">·</span>
                  <span className="inline-flex items-center gap-1 text-subtle">
                    <Calendar className="h-3 w-3" />
                    {selected.date}
                  </span>
                  <span className="text-subtle">· {selected.readTime}</span>
                </div>
                <h3 className="mt-2 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
                  {selected.title}
                </h3>
              </div>

              {selected.image && (
                <figure className="mt-5 overflow-hidden rounded-xl border border-border bg-surface p-2">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="max-h-72 w-full rounded-lg object-cover"
                  />
                  {selected.imageCaption && (
                    <figcaption className="px-2 pt-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                      {selected.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              <div
                className="mt-6 border-t border-border pt-2"
                dangerouslySetInnerHTML={{ __html: selected.contentHtml }}
              />
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
