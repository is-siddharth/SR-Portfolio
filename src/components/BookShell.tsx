"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Menu,
  Minimize2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { PROFILE, type Project } from "@/data/portfolio";
import type { JournalPost } from "@/lib/journal";
import { playPageTurnSound } from "@/lib/pageSound";
import { ThemeToggle } from "./ThemeProvider";
import { SpaceBackdrop } from "./SpaceBackdrop";
import { EditionGate, type Edition } from "./EditionGate";
import { ProjectVisual } from "./ProjectVisual";
import { TechBadge } from "./TechIcon";
import {
  buildReaderSpreads,
  buildRecruiterSpreads,
  type BookSpread,
} from "./BookSpreadPages";

type PageSide = "left" | "right";
type CameraMode = "focused" | "overview";

interface TurnState {
  dir: 1 | -1;
  fromSpread: number;
  toSpread: number;
  targetSide: PageSide;
  phase: "pullback" | "turning" | "settle";
}

interface BookShellProps {
  journalPosts: JournalPost[];
}

export function BookShell({ journalPosts }: BookShellProps) {
  const prefersReducedMotion = useReducedMotion();

  const [edition, setEdition] = useState<Edition | null>(null);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [activeSide, setActiveSide] = useState<PageSide>("right");
  const [cameraMode, setCameraMode] = useState<CameraMode>("focused");
  const [turn, setTurn] = useState<TurnState | null>(null);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [tocOpen, setTocOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeJournalSlug, setActiveJournalSlug] = useState<string | null>(
    journalPosts[0]?.slug ?? null
  );

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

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

  // Spread navigation with 3-step physical choreography:
  // 1) Pull camera back -> 2) Turn physical leaf around central spine -> 3) Settle & focus
  const navigateToSpread = useCallback(
    (
      targetSpread: number,
      targetSide: PageSide = "left",
      totalSpreads = 5
    ) => {
      const clamped = Math.max(0, Math.min(totalSpreads - 1, targetSpread));
      if (turn) return;
      setTocOpen(false);

      if (clamped === spreadIndex) {
        setActiveSide(targetSide);
        setCameraMode("focused");
        return;
      }

      const dir: 1 | -1 = clamped > spreadIndex ? 1 : -1;

      if (prefersReducedMotion) {
        setSpreadIndex(clamped);
        setActiveSide(targetSide);
        setCameraMode("focused");
        if (soundEnabled) playPageTurnSound();
        return;
      }

      clearTimers();
      // Phase 1: Pull camera back to reveal the open book
      setTurn({
        dir,
        fromSpread: spreadIndex,
        toSpread: clamped,
        targetSide,
        phase: "pullback",
      });

      const t1 = window.setTimeout(() => {
        // Phase 2: Turn physical leaf around the central spine
        if (soundEnabled) playPageTurnSound();
        setTurn({
          dir,
          fromSpread: spreadIndex,
          toSpread: clamped,
          targetSide,
          phase: "turning",
        });

        const t2 = window.setTimeout(() => {
          // Phase 3: Commit new spread and glide camera in to newly active page
          setSpreadIndex(clamped);
          setActiveSide(targetSide);
          setCameraMode("focused");
          setTurn({
            dir,
            fromSpread: clamped,
            toSpread: clamped,
            targetSide,
            phase: "settle",
          });

          const t3 = window.setTimeout(() => {
            setTurn(null);
          }, 300);
          timersRef.current.push(t3);
        }, 560);
        timersRef.current.push(t2);
      }, 210);

      timersRef.current.push(t1);
    },
    [spreadIndex, turn, prefersReducedMotion, soundEnabled, clearTimers]
  );

  const spreads: BookSpread[] = useMemo(() => {
    const jump = (idx: number, side: PageSide = "left") => {
      navigateToSpread(idx, side, 5);
    };
    if (edition === "reader") {
      return buildReaderSpreads({
        journalPosts,
        activeJournalSlug,
        onSelectJournal: (slug) => {
          setActiveJournalSlug(slug);
          setActiveSide("right");
          setCameraMode("focused");
        },
        goToSpread: jump,
      });
    }
    return buildRecruiterSpreads({
      onSelectProject: (p) => setSelectedProject(p),
      goToSpread: jump,
    });
  }, [edition, journalPosts, activeJournalSlug, navigateToSpread]);

  const totalSpreads = spreads.length;
  const currentSpread = spreads[spreadIndex] ?? spreads[0];
  const fromSpreadObj = turn ? spreads[turn.fromSpread] ?? currentSpread : currentSpread;
  const toSpreadObj = turn ? spreads[turn.toSpread] ?? currentSpread : currentSpread;

  const isTurning = turn?.phase === "turning";
  const isPulledBack =
    turn?.phase === "pullback" ||
    turn?.phase === "turning" ||
    cameraMode === "overview";

  // Step page-by-page (Left -> Right -> Next Spread Left)
  const stepForward = useCallback(() => {
    if (turn) return;
    if (cameraMode === "overview") {
      setCameraMode("focused");
      setActiveSide("right");
      return;
    }
    if (activeSide === "left") {
      setActiveSide("right");
    } else if (spreadIndex < totalSpreads - 1) {
      navigateToSpread(spreadIndex + 1, "left", totalSpreads);
    }
  }, [turn, cameraMode, activeSide, spreadIndex, totalSpreads, navigateToSpread]);

  const stepBackward = useCallback(() => {
    if (turn) return;
    if (cameraMode === "overview") {
      setCameraMode("focused");
      setActiveSide("left");
      return;
    }
    if (activeSide === "right") {
      setActiveSide("left");
    } else if (spreadIndex > 0) {
      navigateToSpread(spreadIndex - 1, "right", totalSpreads);
    }
  }, [turn, cameraMode, activeSide, spreadIndex, totalSpreads, navigateToSpread]);

  const selectEdition = (nextEdition: Edition) => {
    clearTimers();
    setTurn(null);
    setEdition(nextEdition);
    setSpreadIndex(0);
    setActiveSide("right");
    setCameraMode("focused");
    setTocOpen(false);
    if (soundEnabled) playPageTurnSound();
  };

  useEffect(() => {
    if (!edition) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") stepForward();
      if (e.key === "ArrowLeft") stepBackward();
      if (e.key === "Escape") {
        setTocOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [edition, stepForward, stepBackward]);

  if (!edition) {
    return <EditionGate onSelect={selectEdition} />;
  }

  // Camera transform values — calm, continuous, zero idle bobbing
  const cameraTarget = prefersReducedMotion
    ? { scale: 1, x: "0%", y: 0, rotateX: 0 }
    : isPulledBack
    ? { scale: 0.91, x: "0%", y: 12, rotateX: 10.5 }
    : activeSide === "left"
    ? { scale: 1.13, x: "18%", y: -2, rotateX: 6.5 }
    : { scale: 1.13, x: "-18%", y: -2, rotateX: 6.5 };

  // Dynamic fore-edge paper thickness (increases on left as you advance)
  const leftStackWidth = Math.max(4, Math.min(18, 4 + spreadIndex * 3.5));
  const rightStackWidth = Math.max(
    4,
    Math.min(18, 4 + (totalSpreads - 1 - spreadIndex) * 3.5)
  );

  // Underlying static pages during a physical leaf turn
  const baseLeftContent =
    isTurning && turn.dir === -1
      ? toSpreadObj.left
      : fromSpreadObj.left;
  const baseRightContent =
    isTurning && turn.dir === 1
      ? toSpreadObj.right
      : fromSpreadObj.right;

  const baseLeftFolio =
    isTurning && turn.dir === -1
      ? toSpreadObj.leftFolio
      : fromSpreadObj.leftFolio;
  const baseRightFolio =
    isTurning && turn.dir === 1
      ? toSpreadObj.rightFolio
      : fromSpreadObj.rightFolio;

  const baseLeftTitle =
    isTurning && turn.dir === -1
      ? toSpreadObj.leftTitle
      : fromSpreadObj.leftTitle;
  const baseRightTitle =
    isTurning && turn.dir === 1
      ? toSpreadObj.rightTitle
      : fromSpreadObj.rightTitle;

  const atStart = spreadIndex === 0 && activeSide === "left";
  const atEnd = spreadIndex === totalSpreads - 1 && activeSide === "right";
  const activeFolio =
    activeSide === "left" ? currentSpread.leftFolio : currentSpread.rightFolio;
  const activeTitle =
    activeSide === "left" ? currentSpread.leftTitle : currentSpread.rightTitle;

  return (
    <div className="reading-table relative flex min-h-screen flex-col overflow-hidden">
      <SpaceBackdrop />
      {/* Quiet Grounded Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--nav-border)] bg-[var(--nav-bg)] backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-7">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigateToSpread(0, "right", totalSpreads)}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-[3px] border border-[var(--nav-border)] font-serif text-sm text-[var(--nav-fg)]">
                {PROFILE.initials}
              </span>
              <span className="hidden font-serif text-lg tracking-tight text-[var(--nav-fg)] sm:inline">
                To Become
              </span>
            </button>

            <div className="hidden items-center rounded-[3px] border border-[var(--nav-border)] p-0.5 md:inline-flex">
              <button
                type="button"
                onClick={() => selectEdition("recruiter")}
                className={`inline-flex items-center gap-1 rounded-[2px] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  edition === "recruiter"
                    ? "bg-secondary text-accent-contrast"
                    : "text-[var(--nav-muted)] hover:text-[var(--nav-fg)]"
                }`}
              >
                <Briefcase className="h-3 w-3" />
                Technical
              </button>
              <button
                type="button"
                onClick={() => selectEdition("reader")}
                className={`inline-flex items-center gap-1 rounded-[2px] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  edition === "reader"
                    ? "bg-accent text-accent-contrast"
                    : "text-[var(--nav-muted)] hover:text-[var(--nav-fg)]"
                }`}
              >
                <BookOpen className="h-3 w-3" />
                Reader
              </button>
            </div>
          </div>

          {/* Direct Chapter Links */}
          <nav className="hidden items-center gap-1 lg:flex">
            {spreads.map((sp, idx) => {
              const active = idx === spreadIndex;
              return (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() =>
                    navigateToSpread(idx, idx === 0 ? "right" : "left", totalSpreads)
                  }
                  className={`rounded-[2px] px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    active
                      ? "bg-white/10 text-[var(--nav-fg)] underline decoration-accent decoration-2 underline-offset-[6px]"
                      : "text-[var(--nav-muted)] hover:text-[var(--nav-fg)]"
                  }`}
                >
                  {sp.shortTitle}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* Pull Back / Focus Active Page Toggle (Desktop) */}
            <button
              type="button"
              onClick={() =>
                setCameraMode((prev) =>
                  prev === "focused" ? "overview" : "focused"
                )
              }
              title={
                cameraMode === "focused"
                  ? "Pull back to full spread"
                  : "Focus active page"
              }
              className="hidden h-8 items-center gap-1.5 rounded-[3px] border border-[var(--nav-border)] px-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--nav-muted)] transition-colors hover:text-[var(--nav-fg)] lg:inline-flex cursor-pointer"
            >
              {cameraMode === "focused" ? (
                <>
                  <Minimize2 className="h-3 w-3" />
                  Spread
                </>
              ) : (
                <>
                  <Maximize2 className="h-3 w-3" />
                  Focus
                </>
              )}
            </button>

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
              className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[var(--nav-border)] text-[var(--nav-muted)] transition-colors hover:text-[var(--nav-fg)] cursor-pointer"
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
              className="hidden items-center gap-1.5 rounded-[3px] bg-accent px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-contrast hover:bg-[var(--accent-hover)] sm:inline-flex"
            >
              <Download className="h-3 w-3" />
              CV
            </a>

            <button
              type="button"
              onClick={() => setTocOpen(true)}
              aria-label="Open chapters menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-[3px] border border-[var(--nav-border)] text-[var(--nav-muted)] lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/*                DESKTOP: GROUNDED 3D OPEN BOOK SPREAD                 */}
      {/* ==================================================================== */}
      <main className="book-camera-stage relative z-10 hidden flex-1 items-center justify-center overflow-hidden px-6 py-8 lg:flex">
        <motion.div
          animate={cameraTarget}
          transition={{
            duration: turn?.phase === "pullback" ? 0.22 : turn?.phase === "settle" ? 0.3 : 0.48,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full max-w-[1060px]"
        >
          {/* Hardcover linen boards resting firmly on the table */}
          <div className="hardcover-boards">
            <div className="relative flex h-[640px] w-full items-stretch">
              {/* Left fore-edge stacked paper thickness */}
              <div
                aria-hidden="true"
                className="page-stack-left shrink-0 transition-all duration-500"
                style={{ width: `${leftStackWidth}px` }}
              />

              {/* Two-Page Spread Container */}
              <div
                className="relative grid flex-1 grid-cols-2"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* LEFT PAGE (VERSO) */}
                <div
                  onClick={() => {
                    if (!turn && activeSide !== "left") {
                      setActiveSide("left");
                      setCameraMode("focused");
                    }
                  }}
                  className={`page-verso paper-texture relative flex h-full flex-col justify-between overflow-hidden px-9 py-6 transition-opacity duration-300 ${
                    cameraMode === "focused" && activeSide === "right" && !isPulledBack
                      ? "cursor-pointer opacity-75 hover:opacity-95"
                      : "opacity-100"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-subtle">
                    <span>{edition === "reader" ? "To Become" : PROFILE.name}</span>
                    <span>{baseLeftTitle}</span>
                  </div>

                  <div className="book-scroll flex-1 overflow-y-auto pr-1">
                    {baseLeftContent}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[10px] text-subtle">
                    <span>p. {baseLeftFolio}</span>
                    {activeSide === "left" && cameraMode === "focused" && (
                      <span className="text-accent">Reading</span>
                    )}
                  </div>

                  {/* Subtle sweeping shadow cast onto left page during backward turn */}
                  <AnimatePresence>
                    {isTurning && turn.dir === -1 && (
                      <motion.div
                        initial={{ opacity: 0.28 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 0.54, ease: "easeOut" }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/35 via-black/10 to-transparent"
                      />
                    )}
                  </AnimatePresence>
                </div>

                {/* RIGHT PAGE (RECTO) */}
                <div
                  onClick={() => {
                    if (!turn && activeSide !== "right") {
                      setActiveSide("right");
                      setCameraMode("focused");
                    }
                  }}
                  className={`page-recto paper-texture relative flex h-full flex-col justify-between overflow-hidden px-9 py-6 transition-opacity duration-300 ${
                    cameraMode === "focused" && activeSide === "left" && !isPulledBack
                      ? "cursor-pointer opacity-75 hover:opacity-95"
                      : "opacity-100"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-subtle">
                    <span>{baseRightTitle}</span>
                    <span>
                      {edition === "reader" ? "Reader's Edition" : "Technical Edition"}
                    </span>
                  </div>

                  <div className="book-scroll flex-1 overflow-y-auto pr-1">
                    {baseRightContent}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[10px] text-subtle">
                    {activeSide === "right" && cameraMode === "focused" ? (
                      <span className="text-accent">Reading</span>
                    ) : (
                      <span />
                    )}
                    <span>p. {baseRightFolio}</span>
                  </div>

                  {/* Subtle sweeping shadow cast onto right page during forward turn */}
                  <AnimatePresence>
                    {isTurning && turn.dir === 1 && (
                      <motion.div
                        initial={{ opacity: 0.28 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 0.54, ease: "easeOut" }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/35 via-black/10 to-transparent"
                      />
                    )}
                  </AnimatePresence>
                </div>

                {/* Central stitched spine valley */}
                <div
                  aria-hidden="true"
                  className="spine-seam pointer-events-none absolute inset-y-0 left-1/2 z-20 w-7 -translate-x-1/2"
                />

                {/* ========================================================== */}
                {/*           PHYSICAL TURNING LEAF (HINGED AT SPINE)          */}
                {/* ========================================================== */}
                {isTurning && (
                  <motion.div
                    key={`leaf-${turn.fromSpread}-${turn.toSpread}-${turn.dir}`}
                    initial={{ rotateY: turn.dir === 1 ? 0 : -180 }}
                    animate={{ rotateY: turn.dir === 1 ? -180 : 0 }}
                    transition={{
                      duration: 0.56,
                      ease: [0.42, 0.02, 0.22, 1],
                    }}
                    style={{
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                    }}
                    className="pointer-events-none absolute top-0 left-1/2 z-30 h-full w-1/2"
                  >
                    {/* Front face of the leaf (Recto) */}
                    <div className="leaf-face page-recto paper-texture absolute inset-0 flex flex-col justify-between overflow-hidden border-r border-[var(--paper-edge-line)] px-9 py-6 shadow-xl">
                      <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-subtle">
                        <span>
                          {turn.dir === 1
                            ? fromSpreadObj.rightTitle
                            : toSpreadObj.rightTitle}
                        </span>
                      </div>
                      <div className="flex-1 overflow-hidden">
                        {turn.dir === 1
                          ? fromSpreadObj.right
                          : toSpreadObj.right}
                      </div>
                      <div className="mt-3 text-right font-mono text-[10px] text-subtle">
                        p.{" "}
                        {turn.dir === 1
                          ? fromSpreadObj.rightFolio
                          : toSpreadObj.rightFolio}
                      </div>
                      {/* Subtle mid-turn curvature shadow */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.22, 0.04] }}
                        transition={{ duration: 0.56 }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/25 via-transparent to-black/10"
                      />
                    </div>

                    {/* Back face of the leaf (Verso) */}
                    <div
                      className="leaf-face page-verso paper-texture absolute inset-0 flex flex-col justify-between overflow-hidden border-l border-[var(--paper-edge-line)] px-9 py-6 shadow-xl"
                      style={{ transform: "rotateY(180deg)" }}
                    >
                      <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-subtle">
                        <span>
                          {turn.dir === 1
                            ? toSpreadObj.leftTitle
                            : fromSpreadObj.leftTitle}
                        </span>
                      </div>
                      <div className="flex-1 overflow-hidden">
                        {turn.dir === 1 ? toSpreadObj.left : fromSpreadObj.left}
                      </div>
                      <div className="mt-3 text-left font-mono text-[10px] text-subtle">
                        p.{" "}
                        {turn.dir === 1
                          ? toSpreadObj.leftFolio
                          : fromSpreadObj.leftFolio}
                      </div>
                      <motion.div
                        initial={{ opacity: 0.22 }}
                        animate={{ opacity: [0.22, 0.14, 0] }}
                        transition={{ duration: 0.56 }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/22 via-transparent to-black/10"
                      />
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Right fore-edge stacked paper thickness */}
              <div
                aria-hidden="true"
                className="page-stack-right shrink-0 transition-all duration-500"
                style={{ width: `${rightStackWidth}px` }}
              />
            </div>
          </div>
        </motion.div>
      </main>

      {/* ==================================================================== */}
      {/*           MOBILE / TABLET: CLEAN SINGLE-PAGE ARCHIVAL FOLIO          */}
      {/* ==================================================================== */}
      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-6 lg:hidden">
        <div className="hardcover-boards">
          <div className="paper-texture flex min-h-[540px] flex-col justify-between rounded-[3px] bg-[var(--paper)] px-5 py-6 sm:px-8">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
              <span>{currentSpread.chapterLabel}</span>
              <span>{activeTitle}</span>
            </div>

            <div className="flex-1">
              {activeSide === "left" ? currentSpread.left : currentSpread.right}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-3 font-mono text-[10px] text-subtle">
              <span>p. {activeFolio}</span>
              <span>
                {spreadIndex * 2 + (activeSide === "left" ? 1 : 2)} /{" "}
                {totalSpreads * 2}
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Bottom Reading Controls */}
      <footer className="relative z-20 border-t border-[var(--nav-border)] bg-[var(--nav-bg)] px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={stepBackward}
            disabled={atStart || Boolean(turn)}
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--nav-border)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--nav-fg)] transition-colors hover:bg-white/10 disabled:pointer-events-none disabled:opacity-30 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-1.5">
              {spreads.map((sp, idx) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() =>
                    navigateToSpread(
                      idx,
                      idx === 0 ? "right" : "left",
                      totalSpreads
                    )
                  }
                  aria-label={`Jump to ${sp.shortTitle}`}
                  title={sp.shortTitle}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === spreadIndex
                      ? "w-6 bg-accent"
                      : "w-1.5 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
            <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--nav-muted)]">
              {currentSpread.chapterLabel} · p. {activeFolio}
              <span className="hidden md:inline">
                {" "}
                · Click opposite page or use ← / →
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={stepForward}
            disabled={atEnd || Boolean(turn)}
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--nav-border)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--nav-fg)] transition-colors hover:bg-white/10 disabled:pointer-events-none disabled:opacity-30 cursor-pointer"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </footer>

      {/* Mobile Chapter Index Drawer */}
      <AnimatePresence>
        {tocOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTocOpen(false)}
            className="fixed inset-0 z-50 bg-black/55 lg:hidden"
          >
            <motion.aside
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col border-l border-border bg-[var(--paper)] p-6 text-foreground shadow-2xl"
            >
              <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    Index
                  </div>
                  <div className="font-serif text-2xl">Chapters</div>
                </div>
                <button
                  type="button"
                  onClick={() => setTocOpen(false)}
                  aria-label="Close chapters menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-border text-muted cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mb-4 grid grid-cols-2 gap-1 rounded-[3px] border border-border bg-surface p-1">
                <button
                  type="button"
                  onClick={() => selectEdition("recruiter")}
                  className={`flex items-center justify-center gap-1 rounded-[2px] py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] cursor-pointer ${
                    edition === "recruiter"
                      ? "bg-secondary text-accent-contrast"
                      : "text-muted"
                  }`}
                >
                  <Briefcase className="h-3 w-3" />
                  Technical
                </button>
                <button
                  type="button"
                  onClick={() => selectEdition("reader")}
                  className={`flex items-center justify-center gap-1 rounded-[2px] py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] cursor-pointer ${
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
                {spreads.map((sp, idx) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() =>
                      navigateToSpread(
                        idx,
                        idx === 0 ? "right" : "left",
                        totalSpreads
                      )
                    }
                    className={`flex w-full items-baseline justify-between rounded-[3px] px-3 py-2 text-left cursor-pointer ${
                      idx === spreadIndex
                        ? "bg-accent-soft text-accent"
                        : "hover:bg-surface"
                    }`}
                  >
                    <div>
                      <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] opacity-75">
                        {sp.chapterLabel}
                      </div>
                      <div className="font-serif text-lg">{sp.shortTitle}</div>
                    </div>
                    <span className="font-mono text-[10px] text-subtle">
                      pp. {sp.leftFolio}–{sp.rightFolio}
                    </span>
                  </button>
                ))}
              </nav>

              <a
                href={PROFILE.cvPath}
                download
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-accent px-4 py-2.5 text-xs font-medium text-accent-contrast"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV (PDF)
              </a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="book-scroll relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-border-strong bg-[var(--paper)] p-6 text-foreground shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-border bg-surface text-muted hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-8">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  {selectedProject.category} · {selectedProject.year}
                </div>
                <h3 className="mt-1.5 font-serif text-3xl leading-tight">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="mt-5">
                <ProjectVisual projectId={selectedProject.id} />
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div>
                  <h4 className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    What it is
                  </h4>
                  <p className="leading-relaxed text-foreground/85">
                    {selectedProject.whatItIs}
                  </p>
                </div>
                <div>
                  <h4 className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    What I did
                  </h4>
                  <p className="leading-relaxed text-foreground/85">
                    {selectedProject.whatIDid}
                  </p>
                </div>
                <div>
                  <h4 className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    What I achieved
                  </h4>
                  <p className="leading-relaxed text-foreground/85">
                    {selectedProject.whatIAchieved}
                  </p>
                </div>
                <ul className="space-y-2 border-t border-border pt-4">
                  {selectedProject.highlights.map((h) => (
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
                  {selectedProject.tags.map((tag) => (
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
