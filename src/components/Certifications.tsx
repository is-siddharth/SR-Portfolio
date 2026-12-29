"use client";

import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-8"
    >
      <SectionHeading
        index="06"
        eyebrow="Professional Development"
        title="Ongoing training & certifications"
      />

      <div className="grid gap-6 md:grid-cols-2">
        {CERTIFICATIONS.map((cert, index) => (
          <FadeIn
            key={cert.title}
            delay={index * 0.08}
            className="rounded-2xl border border-border bg-surface p-7"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                <Award className="h-4 w-4" />
                {cert.issuer}
              </span>
              <span className="font-mono text-xs text-subtle">
                {cert.period}
              </span>
            </div>

            <h3 className="font-serif text-2xl leading-snug text-foreground">
              {cert.title}
            </h3>

            <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
              {cert.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
