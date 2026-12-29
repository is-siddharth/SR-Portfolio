"use client";

import { SKILL_GROUPS } from "@/data/portfolio";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
      <SectionHeading
        index="05"
        eyebrow="Capabilities"
        title="Technical skills & toolkit"
        description="Structured across generative AI, data analytics, relational databases, technical publishing, and operations."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, index) => (
          <FadeIn
            key={group.title}
            delay={index * 0.05}
            className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
          >
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.15em] text-accent">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-border bg-background/60 px-2.5 py-1.5 text-xs text-foreground/85"
                >
                  {skill}
                </span>
              ))}
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
