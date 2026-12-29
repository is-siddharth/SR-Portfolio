"use client";

import { Briefcase } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 sm:px-8">
      <SectionHeading
        index="03"
        eyebrow="Experience"
        title="Operations at academic scale"
        description="Leading cross-functional publishing workflows, documentation standards, and technical illustration pipelines."
      />

      <div className="space-y-8">
        {EXPERIENCE.map((item) => (
          <FadeIn
            key={`${item.company}-${item.period}`}
            className="rounded-2xl border border-border bg-surface p-7 sm:p-10"
          >
            <div className="flex flex-col gap-4 border-b border-border pb-7 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span>{item.company}</span>
                  <span className="text-subtle">·</span>
                  <span className="text-subtle">{item.location}</span>
                </div>
                <h3 className="font-serif text-3xl text-foreground sm:text-4xl">
                  {item.role}
                </h3>
                <p className="mt-1.5 text-sm text-muted">{item.subtitle}</p>
              </div>
              <span className="inline-flex w-fit rounded-full border border-border bg-background/60 px-4 py-1.5 font-mono text-xs text-muted">
                {item.period}
              </span>
            </div>

            <div className="mt-7 grid gap-8 md:grid-cols-3">
              <div>
                <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  Key Responsibilities
                </h4>
                <p className="text-sm leading-relaxed text-foreground/85">
                  {item.responsibilities}
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  Key Contributions
                </h4>
                <p className="text-sm leading-relaxed text-foreground/85">
                  {item.contributions}
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  Key Learning
                </h4>
                <p className="text-sm leading-relaxed text-foreground/85">
                  {item.keyLearning}
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
              {item.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-serif text-2xl text-foreground sm:text-3xl">
                    {m.value}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-muted">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
