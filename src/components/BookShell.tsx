"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Download,
  Menu,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  PROFILE,
  READER_CHAPTERS,
  RECRUITER_CHAPTERS,
} from "@/data/portfolio";
import type { JournalPost } from "@/lib/journal";
import { playPageTurnSound } from "@/lib/pageSound";
import { ThemeToggle } from "./ThemeProvider";
import { EditionGate, type Edition } from "./EditionGate";
import {
  BibliographyPage,
  ColophonPage,
  ContentsPage,
  CoverPage,
  CraftPage,
  ExperiencePage,
  ProjectsPage,
} from "./BookChapters";
import {
  CurrentlyPage,
  JournalPage,
  OriginPage,
  PhilosophyPage,
} from "./ReaderChapters";

const pageVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    rotateY: dir > 0 ? 12 : -12,
    x: dir > 0 ? 28 : -28,
    scale: 0.992,
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    x: 0,
    scale: 1,
  },
  exit: (dir: number) => ({
    opacity: 0,
    rotateY: dir > 0 ? -12 : 12,
    x: dir > 0 ? -28 : 28,
    scale: 0.992,
  }),
};

interface BookShellProps {
  journalPosts: JournalPost[];
}

export function BookShell({ journalPosts }: BookShellProps) {
  const [edition, setEdition] = useState<Edition | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [tocOpen, setTocOpen] = useState(false);

  const chapters =
    edition === "reader" ? READER_CHAPTERS : RECRUITER_CHAPTERS;
  const totalPages = chapters.length;
  const currentMeta = chapters[pageIndex] ?? chapters[0];

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sr-sound");
      if (saved === "off") setSoundEnabled(false);
    } catch {
      // ignore
    }
  }, []);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("sr-sound", next ? "on" : "off");
      } catch {
        // ignore
      }
      return next;
    });
  };

  const selectEdition = (nextEdition: Edition) => {
    setEdition(nextEdition);
    setPageIndex(0);
    setDirection(1);
    setTocOpen(false);
    if (soundEnabled) {
      playPageTurnSound();
    }
  };

  const goTo = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(totalPages - 1, target));
      if (clamped === pageIndex) {
        setTocOpen(false);
        return;
      }
      setDirection(clamped > pageIndex ? 1 : -1);
      setPageIndex(clamped);
      setTocOpen(false);
      if (soundEnabled) {
        playPageTurnSound();
      }
    },
    [pageIndex, totalPages, soundEnabled]
  );

  const nextPage = useCallback(() => goTo(pageIndex + 1), [goTo, pageIndex]);
  const prevPage = useCallback(() => goTo(pageIndex - 1), [goTo, pageIndex]);

  useEffect(() => {
    if (!edition) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") nextPage();
      if (e.key === "ArrowLeft") prevPage();
      if (e.key === "Escape") setTocOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [edition, nextPage, prevPage]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (Math.abs(info.offset.x) > 70) {
      if (info.offset.x < 0) nextPage();
      else prevPage();
    }
  };

  // Entry prompt before opening the book
  if (!edition) {
    return <EditionGate onSelect={selectEdition} />;
  }

  const renderPage = () => {
    switch (currentMeta.id) {
      case "cover":
        return (
          <CoverPage goTo={goTo} edition={edition} chapters={chapters} />
        );
      case "contents":
        return (
          <ContentsPage goTo={goTo} edition={edition} chapters={chapters} />
        );
      case "projects":
        return <ProjectsPage />;
      case "experience":
        return <ExperiencePage />;
      case "bibliography":
        return <BibliographyPage />;
      case "craft":
        return <CraftPage />;
      case "origin":
        return <OriginPage />;
      case "philosophy":
        return <PhilosophyPage />;
      case "currently":
        return <CurrentlyPage />;
      case "journal":
        return <JournalPage posts={journalPosts} />;
      case "colophon":
        return <ColophonPage />;
      default:
        return (
          <CoverPage goTo={goTo} edition={edition} chapters={chapters} />
        );
    }
  };

  const progress = ((pageIndex + 1) / totalPages) * 100;

  return (
    <div className="desk-surface flex min-h-screen flex-col text-foreground">
      {/* Professional Editorial Navbar */}
      <header className="sticky top-0 z-40 border-b border-border bg-[var(--nav-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-[1260px] items-center justify-between gap-2 px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goTo(0)}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-accent/45 bg-accent-soft font-serif text-sm text-accent">
                {PROFILE.initials}
              </span>
              <span className="hidden font-serif text-xl tracking-tight text-foreground sm:inline">
                {PROFILE.name}
              </span>
            </button>

            {/* Quick Edition Switcher Pill */}
            <div className="hidden items-center rounded-full border border-border bg-surface/90 p-0.5 md:inline-flex">
              <button
                type="button"
                onClick={() => selectEdition("recruiter")}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  edition === "recruiter"
                    ? "bg-secondary text-accent-contrast"
                    : "text-subtle hover:text-foreground"
                }`}
              >
                <Briefcase className="h-3 w-3" />
                Recruiter
              </button>
              <button
                type="button"
                onClick={() => selectEdition("reader")}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  edition === "reader"
                    ? "bg-accent text-accent-contrast"
                    : "text-subtle hover:text-foreground"
                }`}
              >
                <BookOpen className="h-3 w-3" />
                Reader
              </button>
            </div>
          </div>

          {/* Direct desktop chapter links with active underline */}
          <nav className="hidden items-center gap-0.5 xl:flex">
            {chapters.slice(1).map((item, idx) => {
              const targetIdx = idx + 1;
              const active = pageIndex === targetIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(targetIdx)}
                  className={`relative rounded-full px-2.5 py-1.5 text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                    active
                      ? "text-accent"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.title === "Table of Contents"
                    ? "Contents"
                    : item.title === "Correspondence"
                    ? "Contact"
                    : item.title === "Write a Letter"
                    ? "Contact"
                    : item.title === "Published Library"
                    ? "Library"
                    : item.title === "Technical Papers"
                    ? "Papers"
                    : item.title === "Craft & Toolkit"
                    ? "Toolkit"
                    : item.title === "Selected Works"
                    ? "Projects"
                    : item.title}
                  {active && (
                    <motion.span
                      layoutId="activeChapterUnderline"
                      className="absolute inset-x-2.5 -bottom-[11px] h-[2px] rounded-full bg-accent"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={
                soundEnabled
                  ? "Mute page-turn sound"
                  : "Enable page-turn sound"
              }
              title={
                soundEnabled ? "Page-turn sound: On" : "Page-turn sound: Off"
              }
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-full border px-2.5 font-mono text-[11px] transition-colors cursor-pointer ${
                soundEnabled
                  ? "border-accent/40 bg-accent-soft text-accent"
                  : "border-border bg-surface/80 text-subtle hover:text-foreground"
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            <ThemeToggle />

            <a
              href={PROFILE.cvPath}
              download
              className="hidden items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-accent-contrast transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              CV
            </a>

            <button
              type="button"
              onClick={() => setTocOpen(true)}
              aria-label="Open chapters menu"
              className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-border bg-surface text-muted xl:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Thin reading progress bar */}
        <div className="h-[2px] w-full bg-border/50">
          <div
            className="h-full bg-accent/80 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Main Book Stage with generous margins */}
      <main className="book-stage relative mx-auto flex w-full max-w-[1260px] flex-1 items-center justify-center px-3 pt-7 pb-8 sm:px-7 sm:pt-9 sm:pb-10">
        <button
          type="button"
          onClick={prevPage}
          disabled={pageIndex === 0}
          aria-label="Previous page"
          className="mr-3 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-strong bg-background/85 text-muted shadow-sm transition-all hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-25 xl:inline-flex cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="book-frame w-full rounded-2xl">
          {pageIndex >= 1 && (
            <div
              aria-hidden
              className="book-spine-shadow pointer-events-none absolute inset-0 z-10 rounded-2xl"
            />
          )}

          {/* Classic running header inside pages */}
          <div className="flex items-center justify-between border-b border-border/80 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-subtle sm:px-11">
            <span>
              {edition === "reader" ? "Reader's Edition" : "Technical Edition"}
            </span>
            <span className="hidden sm:inline">{currentMeta.title}</span>
            <span>{currentMeta.label}</span>
          </div>

          <div className="relative min-h-[540px] overflow-hidden sm:min-h-[590px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${edition}-${currentMeta.id}`}
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={handleDragEnd}
                style={{
                  transformOrigin:
                    direction > 0 ? "left center" : "right center",
                  transformStyle: "preserve-3d",
                }}
                className="book-scroll h-full max-h-[75vh] overflow-y-auto px-6 py-7 sm:px-12 sm:py-10"
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between border-t border-border/80 px-6 py-3 sm:px-11">
            <button
              type="button"
              onClick={prevPage}
              disabled={pageIndex === 0}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent disabled:pointer-events-none disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </button>

            <div className="font-mono text-[11px] tracking-[0.14em] text-subtle">
              — {currentMeta.folio} —
            </div>

            <button
              type="button"
              onClick={nextPage}
              disabled={pageIndex === totalPages - 1}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent disabled:pointer-events-none disabled:opacity-30 cursor-pointer"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={nextPage}
          disabled={pageIndex === totalPages - 1}
          aria-label="Next page"
          className="ml-3 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-strong bg-background/85 text-muted shadow-sm transition-all hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-25 xl:inline-flex cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </main>

      {/* Bottom chapter dots */}
      <footer className="pb-5 text-center">
        <div className="flex items-center justify-center gap-2">
          {chapters.map((chapter, idx) => (
            <button
              key={chapter.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Go to ${chapter.label}: ${chapter.title}`}
              title={`${chapter.label} — ${chapter.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === pageIndex
                  ? "w-7 bg-accent"
                  : "w-1.5 bg-border-strong hover:bg-muted"
              }`}
            />
          ))}
        </div>
        <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-subtle">
          Turn pages with ← / → keys, swipe, or chapter tabs
        </p>
      </footer>

      {/* Chapters & Edition Drawer */}
      <AnimatePresence>
        {tocOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTocOpen(false)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm xl:hidden"
          >
            <motion.aside
              initial={{ x: 320 }}
              animate={{ x: 0 }}
              exit={{ x: 320 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col border-l border-border-strong bg-background p-6 shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    Index
                  </div>
                  <div className="font-serif text-2xl text-foreground">
                    Chapters
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setTocOpen(false)}
                  aria-label="Close chapters menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted hover:text-foreground cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Mobile edition switcher */}
              <div className="mb-4 grid grid-cols-2 gap-1.5 rounded-xl border border-border bg-surface p-1">
                <button
                  type="button"
                  onClick={() => selectEdition("recruiter")}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 font-mono text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                    edition === "recruiter"
                      ? "bg-secondary text-accent-contrast"
                      : "text-muted"
                  }`}
                >
                  <Briefcase className="h-3 w-3" />
                  Recruiter
                </button>
                <button
                  type="button"
                  onClick={() => selectEdition("reader")}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 font-mono text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                    edition === "reader"
                      ? "bg-accent text-accent-contrast"
                      : "text-muted"
                  }`}
                >
                  <BookOpen className="h-3 w-3" />
                  Reader
                </button>
              </div>

              <nav className="flex-1 space-y-1.5 overflow-y-auto">
                {chapters.map((chapter, idx) => {
                  const active = idx === pageIndex;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => goTo(idx)}
                      className={`flex w-full items-baseline justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-accent-soft text-accent"
                          : "text-foreground/85 hover:bg-surface"
                      }`}
                    >
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-80">
                          {chapter.label}
                        </div>
                        <div className="font-serif text-xl">{chapter.title}</div>
                      </div>
                      <span className="font-mono text-[11px] text-subtle">
                        {chapter.folio}
                      </span>
                    </button>
                  );
                })}
              </nav>

              <a
                href={PROFILE.cvPath}
                download
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-medium text-accent-contrast"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV (PDF)
              </a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
