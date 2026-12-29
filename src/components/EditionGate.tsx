"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Briefcase } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeProvider";

export type Edition = "recruiter" | "reader";

interface EditionGateProps {
  onSelect: (edition: Edition) => void;
}

export function EditionGate({ onSelect }: EditionGateProps) {
  return (
    <div className="desk-surface flex min-h-screen flex-col justify-between px-4 py-6 sm:px-8 sm:py-8">
      {/* Subtle top header */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-accent/45 bg-accent-soft font-serif text-sm text-accent">
            {PROFILE.initials}
          </span>
          <span className="font-serif text-xl tracking-tight text-foreground">
            {PROFILE.name}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-subtle sm:inline">
            {PROFILE.editionMeta}
          </span>
          <ThemeToggle />
        </div>
      </div>

      {/* Centered Book Frontispiece Gate */}
      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto my-8 w-full max-w-5xl"
      >
        <div className="book-frame overflow-hidden rounded-3xl px-6 py-9 sm:px-12 sm:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left artwork vignette */}
            <div className="flex flex-col items-center lg:col-span-4">
              <div className="relative w-full max-w-[240px] overflow-hidden rounded-2xl border border-border-strong bg-surface p-2 shadow-md">
                <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-[#f5efe4]">
                  <Image
                    src="/images/cover-plate.jpg"
                    alt="Book edition artwork"
                    fill
                    priority
                    sizes="240px"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                Two Editions · One Book
              </p>
            </div>

            {/* Right prompt & two choices */}
            <div className="space-y-6 lg:col-span-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                  Before You Open the Cover
                </p>
                <h1 className="mt-2 font-serif text-4xl leading-[1.06] text-foreground sm:text-5xl">
                  How would you like to{" "}
                  <span className="italic text-accent">read</span> this book?
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                  This monograph has two curated paths. Choose the edition that
                  matches what you came looking for — you can switch editions
                  anytime from the top bar.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Recruiter Edition */}
                <button
                  type="button"
                  onClick={() => onSelect("recruiter")}
                  className="group flex flex-col justify-between rounded-2xl border border-border-strong bg-surface p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary hover:bg-surface-hover cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-soft text-secondary">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
                        Edition I
                      </span>
                    </div>

                    <div>
                      <h2 className="font-serif text-2xl text-foreground">
                        I&apos;m a Recruiter
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        Direct path to AI/ML projects, SciAstra experience,
                        peer-reviewed technical papers, toolkit &amp; CV.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-3 text-xs font-medium text-secondary">
                    <span>Open Technical Edition</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>

                {/* General Reader Edition */}
                <button
                  type="button"
                  onClick={() => onSelect("reader")}
                  className="group flex flex-col justify-between rounded-2xl border border-border-strong bg-surface p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface-hover cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                        <BookOpen className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                        Edition II
                      </span>
                    </div>

                    <div>
                      <h2 className="font-serif text-2xl text-foreground">
                        I&apos;m Here to Know You
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        Origin story, philosophies, my 2nd book{" "}
                        <em>Almost Real</em>, and my live journal of ideas &amp;
                        notes.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-3 text-xs font-medium text-accent">
                    <span>Open Reader&apos;s Edition</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.main>

      {/* Quiet footer */}
      <div className="mx-auto w-full max-w-5xl text-center font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
        {PROFILE.location} · Author · AI / ML · Data Analytics
      </div>
    </div>
  );
}
