"use client";

export function ProjectVisual({ projectId }: { projectId: string }) {
  if (projectId === "ai-data-analysis-platform") {
    return (
      <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background/85 p-3.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
            Profiler · Anomaly Scan
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary-soft px-2 py-0.5 font-mono text-[9px] text-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            Live QA
          </span>
        </div>

        {/* Clean SVG trend + anomaly dots */}
        <svg
          viewBox="0 0 240 60"
          className="h-14 w-full overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M 0 46 Q 26 42, 42 36 T 82 28 T 118 40 T 152 14 T 192 26 T 240 18 L 240 60 L 0 60 Z"
            fill="var(--accent)"
            fillOpacity="0.12"
          />
          <path
            d="M 0 46 Q 26 42, 42 36 T 82 28 T 118 40 T 152 14 T 192 26 T 240 18"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Highlighted anomaly point */}
          <circle cx="152" cy="14" r="6" fill="var(--accent)" fillOpacity="0.22" />
          <circle cx="152" cy="14" r="3" fill="var(--accent)" />
          <circle cx="82" cy="28" r="2.2" fill="var(--secondary)" />
          <circle cx="192" cy="26" r="2.2" fill="var(--secondary)" />
        </svg>

        <div className="flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[9px] text-muted">
          <span>Nulls · Dupes</span>
          <span>Dynamic KPIs</span>
          <span className="text-accent">RAG Insights</span>
        </div>
      </div>
    );
  }

  if (projectId === "ai-health-assistant") {
    return (
      <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background/85 p-3.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
            RAG Nutrition Pipeline
          </span>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[9px] text-accent">
            FAISS
          </span>
        </div>

        {/* Crisp 3-node architecture flow */}
        <div className="flex items-center justify-between gap-1.5 py-2">
          <div className="flex-1 rounded-lg border border-border bg-surface px-2 py-2 text-center">
            <div className="font-mono text-[9px] text-subtle">INPUT</div>
            <div className="mt-0.5 text-[10px] font-medium text-foreground">
              BMI · TDEE
            </div>
          </div>
          <span className="font-mono text-xs text-accent">→</span>
          <div className="flex-1 rounded-lg border border-accent/40 bg-accent-soft px-2 py-2 text-center">
            <div className="font-mono text-[9px] text-accent">RETRIEVE</div>
            <div className="mt-0.5 text-[10px] font-medium text-foreground">
              Vector KB
            </div>
          </div>
          <span className="font-mono text-xs text-accent">→</span>
          <div className="flex-1 rounded-lg border border-secondary/40 bg-secondary-soft px-2 py-2 text-center">
            <div className="font-mono text-[9px] text-secondary">OUTPUT</div>
            <div className="mt-0.5 text-[10px] font-medium text-foreground">
              Diet Plan
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[9px] text-muted">
          <span>Preferences</span>
          <span>Allergies</span>
          <span className="text-secondary">LLM Chat</span>
        </div>
      </div>
    );
  }

  // Workforce Layoff Risk — Radial Accuracy Gauge + mini histogram
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - 0.885);

  return (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background/85 p-3.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
          Random Forest Model
        </span>
        <span className="rounded-full bg-secondary-soft px-2 py-0.5 font-mono text-[9px] text-secondary">
          20K+ rows
        </span>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex h-[74px] w-[74px] shrink-0 items-center justify-center">
          <svg
            viewBox="0 0 74 74"
            className="h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="37"
              cy="37"
              r={radius}
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="6"
            />
            <circle
              cx="37"
              cy="37"
              r={radius}
              fill="none"
              stroke="var(--secondary)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <span className="absolute font-serif text-lg text-foreground">
            88.5%
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-1.5">
          {[
            { label: "SQL", pct: "92%" },
            { label: "Power BI", pct: "84%" },
            { label: "ML Eval", pct: "88%" },
          ].map((bar) => (
            <div key={bar.label} className="space-y-0.5">
              <div className="flex justify-between font-mono text-[9px] text-muted">
                <span>{bar.label}</span>
                <span>{bar.pct}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: bar.pct }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border/60 pt-2 font-mono text-[9px] text-muted">
        <span>PostgreSQL</span>
        <span className="text-secondary">Capstone Project</span>
      </div>
    </div>
  );
}
