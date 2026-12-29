"use client";

import { GraduationCap } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
      <SectionHeading
        index="01"
        eyebrow="Profile"
        title="Where data meets structure"
        description="A blend of AI engineering, analytical rigor, operational execution, and published scientific curiosity."
      />

      <div className="grid gap-12 lg:grid-cols-12">
        <FadeIn className="space-y-5 lg:col-span-7">
          {PROFILE.aboutParagraphs.map((para, i) => (
            <p
              key={i}
              className="text-base leading-[1.8] text-foreground/85 sm:text-[17px]"
            >
              {para}
            </p>
          ))}
        </FadeIn>

        <FadeIn delay={0.1} className="space-y-8 lg:col-span-5">
          {/* Education card */}
          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                <GraduationCap className="h-4 w-4" />
                Education
              </span>
              <span className="font-mono text-xs text-subtle">
                {PROFILE.education.period}
              </span>
            </div>
            <h3 className="text-base font-medium leading-snug text-foreground">
              {PROFILE.education.degree}
            </h3>
            <p className="mt-2 text-sm text-muted">
              {PROFILE.education.institution}
            </p>
            <p className="mt-0.5 text-xs text-subtle">
              {PROFILE.education.affiliation}
            </p>
          </div>

          {/* Interests */}
          <div>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-subtle">
              Research &amp; Focus Interests
            </h3>
            <div className="flex flex-wrap gap-2">
              {PROFILE.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
