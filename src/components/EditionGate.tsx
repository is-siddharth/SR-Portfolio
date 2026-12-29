"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, Briefcase } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { withBasePath } from "@/lib/assetPath";
import { ThemeToggle } from "./ThemeProvider";
import { SpaceBackdrop } from "./SpaceBackdrop";

export type Edition = "recruiter" | "reader";

interface EditionGateProps {
  onSelect: (edition: Edition) => void;
}

export function EditionGate({ onSelect }: EditionGateProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="reading-table relative flex min-h-screen flex-col justify-between overflow-hidden px-4 py-6 sm:px-8 sm:py-8">
      <SpaceBackdrop />
      {/* Grounded top header */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--nav-border)] bg-black/10 font-serif text-sm font-medium text-[var(--nav-fg)]">
            {PROFILE.initials}
          </span>
          <span className="font-serif text-xl tracking-tight text-[var(--nav-fg)]">
            To Become
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--nav-muted)] sm:inline">
            {PROFILE.name} · 2026
          </span>
          <ThemeToggle />
        </div>
      </div>

      {/* Physical linen-bound chooser resting on the table */}
      <motion.main
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto my-8 w-full max-w-4xl"
      >
        <div className="hardcover-boards">
          <div className="paper-texture rounded-[3px] bg-[var(--paper)] px-6 py-8 sm:px-11 sm:py-10">
            <div className="mb-8 border-b border-border pb-6 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-accent">
                To Become · Siddharth Rana
              </p>
              <h1 className="mt-2 font-serif text-4xl font-normal leading-[1.08] text-foreground sm:text-5xl">
                Choose your <span className="italic">edition</span>
              </h1>
              <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-muted">
                This volume opens in two ways. Choose the path that suits you.
                You can switch editions anytime from the top bar.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {/* Technical / Recruiter Edition */}
              <button
                type="button"
                onClick={() => onSelect("recruiter")}
                className="group flex flex-col overflow-hidden rounded-[4px] border border-border-strong bg-surface text-left transition-colors hover:border-secondary hover:bg-surface-hover cursor-pointer"
              >
                <div className="flex h-[270px] w-full items-center justify-center overflow-hidden border-b border-border bg-[#e6dfd3] p-3 sm:h-[300px]">
                  <div className="relative h-full w-full overflow-hidden rounded-[2px]">
                    <Image
                      src={withBasePath("/images/sr-technical.png")}
                      alt="Siddharth Rana, Technical Edition portrait"
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, 420px"
                      className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
                      <Briefcase className="h-3 w-3" />
                      Technical Edition
                    </div>
                    <h2 className="font-serif text-2xl text-foreground">
                      I&apos;m a Recruiter
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      AI / ML &amp; analytics projects, SciAstra operations,
                      peer-reviewed papers, technical stack, and CV.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary">
                    <span>Open Volume I</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </button>

              {/* Reader's / General Edition */}
              <button
                type="button"
                onClick={() => onSelect("reader")}
                className="group flex flex-col overflow-hidden rounded-[4px] border border-border-strong bg-surface text-left transition-colors hover:border-accent hover:bg-surface-hover cursor-pointer"
              >
                <div className="flex h-[270px] w-full items-center justify-center overflow-hidden border-b border-border bg-[#e6dfd3] p-3 sm:h-[300px]">
                  <div className="relative h-full w-full overflow-hidden rounded-[2px]">
                    <Image
                      src={withBasePath("/images/sr-general.jpg")}
                      alt="Siddharth Rana, Reader's Edition portrait"
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, 420px"
                      className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      <BookOpen className="h-3 w-3" />
                      Reader&apos;s Edition
                    </div>
                    <h2 className="font-serif text-2xl text-foreground">
                      I&apos;m Here to Know You
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      How it started, philosophies, my finished 2nd book{" "}
                      <em>Almost Real</em>, and my live journal of ideas.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                    <span>Open Volume II</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.main>

      {/* Quiet footer */}
      <div className="relative z-10 mx-auto w-full max-w-5xl text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--nav-muted)]">
        {PROFILE.location} · Author · AI / ML · Data Analytics
      </div>
    </div>
  );
}
