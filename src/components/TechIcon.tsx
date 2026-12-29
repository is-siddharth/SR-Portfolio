import type { SVGProps } from "react";

interface TechIconProps {
  name: string;
  size?: "sm" | "md";
}

interface IconDef {
  bgLight: string;
  bgDark: string;
  colorLight: string;
  colorDark: string;
  glyph: (props: SVGProps<SVGSVGElement>) => React.JSX.Element;
}

const ICONS: Record<string, IconDef> = {
  Python: {
    bgLight: "rgba(55,118,171,0.12)",
    bgDark: "rgba(75,139,190,0.18)",
    colorLight: "#306998",
    colorDark: "#6cb0ea",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
        <path d="M11.9 2C7.4 2 7.8 3.9 7.8 3.9v2h4.2v.6H6.1S3 6.1 3 10.6s2.7 4.4 2.7 4.4h1.6v-2.1s-.1-2.7 2.7-2.7h4.6s2.6 0 2.6-2.5V4.6S17.6 2 11.9 2zm-2.1 1.6a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" />
        <path d="M12.1 22c4.5 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9S21 17.9 21 13.4s-2.7-4.4-2.7-4.4h-1.6v2.1s.1 2.7-2.7 2.7H9.4s-2.6 0-2.6 2.5v3.1S6.4 22 12.1 22zm2.1-1.6a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" />
      </svg>
    ),
  },
  SQL: {
    bgLight: "rgba(13,115,155,0.12)",
    bgDark: "rgba(56,189,248,0.16)",
    colorLight: "#0c6e91",
    colorDark: "#5cc8f5",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...p}>
        <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
        <path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" />
        <path d="M4.5 12v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" />
      </svg>
    ),
  },
  Java: {
    bgLight: "rgba(215,90,42,0.12)",
    bgDark: "rgba(240,120,75,0.18)",
    colorLight: "#c44d22",
    colorDark: "#f28e64",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" {...p}>
        <path d="M17 11h1a3 3 0 0 1 0 6h-1" />
        <path d="M5 11h12v4a6 6 0 0 1-12 0v-4z" />
        <path d="M9 4s-1 1.5 0 3" />
        <path d="M13 3s-1 1.8 0 3.5" />
        <path d="M4 20h14" />
      </svg>
    ),
  },
  PostgreSQL: {
    bgLight: "rgba(51,103,145,0.13)",
    bgDark: "rgba(96,156,204,0.18)",
    colorLight: "#2f5f87",
    colorDark: "#7ab5e3",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" {...p}>
        <ellipse cx="12" cy="6" rx="7" ry="2.6" />
        <path d="M5 6v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6" />
        <path d="M5 12v5.5c0 1.4 3.1 2.5 7 2.5 1.8 0 3.5-.25 4.8-.7" />
        <path d="M18.5 15.5c1.5 1.5 1 4.5-1 5" />
      </svg>
    ),
  },
  "SQL Server": {
    bgLight: "rgba(186,45,45,0.11)",
    bgDark: "rgba(232,96,96,0.17)",
    colorLight: "#a92929",
    colorDark: "#eb7c7c",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...p}>
        <rect x="4" y="4" width="16" height="5" rx="1.5" />
        <rect x="4" y="10" width="16" height="5" rx="1.5" />
        <rect x="4" y="16" width="16" height="4" rx="1.5" />
        <circle cx="7.5" cy="6.5" r="0.8" fill="currentColor" />
        <circle cx="7.5" cy="12.5" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  MySQL: {
    bgLight: "rgba(0,117,143,0.12)",
    bgDark: "rgba(45,180,206,0.17)",
    colorLight: "#006980",
    colorDark: "#53c6de",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" {...p}>
        <path d="M4 16c2-5 6-9 11-9 2 0 4 1 5 3-2 0-3.5.8-4.5 2 1.5 0 3 .5 4 1.5-2.5 2-6 3.5-10 3.5-2.2 0-4-.3-5.5-1z" />
        <circle cx="14.5" cy="10" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  "Power BI": {
    bgLight: "rgba(217,155,14,0.14)",
    bgDark: "rgba(242,192,55,0.17)",
    colorLight: "#a67605",
    colorDark: "#f2c84b",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
        <rect x="4" y="12" width="4" height="8" rx="1" />
        <rect x="10" y="8" width="4" height="12" rx="1" />
        <rect x="16" y="4" width="4" height="16" rx="1" />
      </svg>
    ),
  },
  "Microsoft Excel": {
    bgLight: "rgba(29,111,66,0.12)",
    bgDark: "rgba(62,180,112,0.18)",
    colorLight: "#1d6f42",
    colorDark: "#5cd18e",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" {...p}>
        <rect x="4" y="4" width="16" height="16" rx="2.5" />
        <path d="M9 9l6 6M15 9l-6 6" />
      </svg>
    ),
  },
  Pandas: {
    bgLight: "rgba(42,36,110,0.12)",
    bgDark: "rgba(139,130,235,0.18)",
    colorLight: "#2e2778",
    colorDark: "#a69ff5",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
        <rect x="5" y="4" width="3" height="16" rx="1" />
        <rect x="10.5" y="8" width="3" height="12" rx="1" />
        <rect x="10.5" y="4" width="3" height="2.6" rx="0.8" opacity="0.55" />
        <rect x="16" y="4" width="3" height="16" rx="1" />
      </svg>
    ),
  },
  NumPy: {
    bgLight: "rgba(77,119,207,0.13)",
    bgDark: "rgba(110,160,245,0.18)",
    colorLight: "#335fb5",
    colorDark: "#82b4fc",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" {...p}>
        <polygon points="12 2.5 20 7 20 17 12 21.5 4 17 4 7" />
        <path d="M12 2.5v19M4 7l8 5 8-5" />
      </svg>
    ),
  },
  Matplotlib: {
    bgLight: "rgba(17,85,124,0.12)",
    bgDark: "rgba(85,165,212,0.18)",
    colorLight: "#11557c",
    colorDark: "#6ebde8",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" {...p}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 12L18 7.5" />
        <path d="M12 12V4.5" />
        <path d="M12 12l5 5.5" />
      </svg>
    ),
  },
  Seaborn: {
    bgLight: "rgba(67,138,143,0.13)",
    bgDark: "rgba(98,195,200,0.18)",
    colorLight: "#2e7479",
    colorDark: "#6fd1d6",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" {...p}>
        <path d="M3 16c3-7 6-7 9 0s6 7 9-8" />
        <circle cx="7" cy="11" r="1.2" fill="currentColor" />
        <circle cx="14" cy="15" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  "Scikit-learn": {
    bgLight: "rgba(220,126,38,0.13)",
    bgDark: "rgba(247,158,72,0.18)",
    colorLight: "#b86416",
    colorDark: "#f7ab60",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...p}>
        <circle cx="9" cy="14" r="5" />
        <circle cx="16.5" cy="8.5" r="3" fill="currentColor" fillOpacity="0.25" />
      </svg>
    ),
  },
  "Random Forest": {
    bgLight: "rgba(46,115,82,0.13)",
    bgDark: "rgba(88,180,136,0.18)",
    colorLight: "#286649",
    colorDark: "#6bc79b",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...p}>
        <path d="M12 4l4 6h-3l4 5H7l4-5H8l4-6z" />
        <path d="M12 15v5" />
      </svg>
    ),
  },
  "LLM APIs": {
    bgLight: "rgba(139,58,43,0.12)",
    bgDark: "rgba(212,132,90,0.18)",
    colorLight: "#8b3a2b",
    colorDark: "#e39b74",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" {...p}>
        <path d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3z" />
        <path d="M18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8L18 16z" />
      </svg>
    ),
  },
  "Retrieval-Augmented Generation (RAG)": {
    bgLight: "rgba(116,74,179,0.12)",
    bgDark: "rgba(166,130,232,0.18)",
    colorLight: "#653ca6",
    colorDark: "#b899f0",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...p}>
        <rect x="3" y="5" width="7" height="14" rx="1.5" />
        <path d="M10 12h4" />
        <path d="M14 9l3 3-3 3" />
        <circle cx="19" cy="12" r="2.2" />
      </svg>
    ),
  },
  FAISS: {
    bgLight: "rgba(24,108,214,0.12)",
    bgDark: "rgba(88,162,248,0.18)",
    colorLight: "#165cb5",
    colorDark: "#70b2fc",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...p}>
        <circle cx="6" cy="6" r="2" />
        <circle cx="18" cy="7" r="2" />
        <circle cx="12" cy="18" r="2" />
        <path d="M8 6.5l8 .5M7 8l4 8M17 9l-4 7" />
      </svg>
    ),
  },
  "Hugging Face": {
    bgLight: "rgba(218,160,20,0.14)",
    bgDark: "rgba(255,209,75,0.16)",
    colorLight: "#a67700",
    colorDark: "#ffd352",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" {...p}>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="9.2" cy="10" r="1" fill="currentColor" />
        <circle cx="14.8" cy="10" r="1" fill="currentColor" />
        <path d="M8.5 14.5c1 1.7 2.2 2.3 3.5 2.3s2.5-.6 3.5-2.3" />
      </svg>
    ),
  },
  Streamlit: {
    bgLight: "rgba(235,68,68,0.12)",
    bgDark: "rgba(255,105,105,0.18)",
    colorLight: "#c82d2d",
    colorDark: "#ff8080",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
        <path d="M12 4l4 8-4 8-4-8 4-8z" opacity="0.9" />
        <path d="M5 10l4 10-6-5 2-5z" opacity="0.65" />
        <path d="M19 10l2 5-6 5 4-10z" opacity="0.65" />
      </svg>
    ),
  },
  LaTeX: {
    bgLight: "rgba(0,128,128,0.12)",
    bgDark: "rgba(64,196,196,0.17)",
    colorLight: "#006969",
    colorDark: "#5cd1d1",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" {...p}>
        <path d="M5 7h8M9 7v10" />
        <path d="M14 11h5M14 11v6h5M14 14h4" />
      </svg>
    ),
  },
  Mathcha: {
    bgLight: "rgba(155,75,112,0.12)",
    bgDark: "rgba(218,122,166,0.18)",
    colorLight: "#8a3c60",
    colorDark: "#e394b9",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" {...p}>
        <path d="M17 5h-9l5 7-5 7h9" />
      </svg>
    ),
  },
  Git: {
    bgLight: "rgba(232,78,48,0.12)",
    bgDark: "rgba(244,108,82,0.18)",
    colorLight: "#c43f25",
    colorDark: "#f2816b",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...p}>
        <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" />
        <circle cx="12" cy="9" r="1.4" fill="currentColor" />
        <circle cx="12" cy="15.5" r="1.4" fill="currentColor" />
        <path d="M12 10.4v3.7" />
      </svg>
    ),
  },
  GitHub: {
    bgLight: "rgba(36,41,47,0.1)",
    bgDark: "rgba(235,230,222,0.13)",
    colorLight: "#24292f",
    colorDark: "#ebe6de",
    glyph: (p) => (
      <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
        <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.48.09.65-.2.65-.46v-1.6c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.06-1.4-1.06-1.4-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.61.33-1.03.6-1.27-2.1-.24-4.32-1.05-4.32-4.68 0-1.04.37-1.88.98-2.55-.1-.24-.43-1.2.09-2.5 0 0 .8-.26 2.62.97a9.1 9.1 0 0 1 4.76 0c1.82-1.23 2.62-.97 2.62-.97.52 1.3.19 2.26.09 2.5.61.67.98 1.51.98 2.55 0 3.64-2.22 4.44-4.33 4.67.34.3.64.87.64 1.76v2.6c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5z" />
      </svg>
    ),
  },
};

export function TechBadge({ name, size = "md" }: TechIconProps) {
  const def = ICONS[name];
  const shortLabel =
    name === "Retrieval-Augmented Generation (RAG)" ? "RAG" : name;

  if (!def) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/70 px-2.5 py-1.5 text-xs text-foreground/85">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        {shortLabel}
      </span>
    );
  }

  return (
    <span
      className={`tech-badge inline-flex items-center gap-2 rounded-lg border border-border/80 bg-background/75 transition-colors hover:border-border-strong ${
        size === "sm" ? "px-2 py-1 text-[11px]" : "px-2.5 py-1.5 text-xs"
      }`}
      style={
        {
          "--tb-bg-light": def.bgLight,
          "--tb-bg-dark": def.bgDark,
          "--tb-fg-light": def.colorLight,
          "--tb-fg-dark": def.colorDark,
        } as React.CSSProperties
      }
    >
      <span
        className={`tech-badge-icon inline-flex shrink-0 items-center justify-center rounded-md ${
          size === "sm" ? "h-4.5 w-4.5" : "h-5.5 w-5.5"
        }`}
      >
        {def.glyph({
          className: size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5",
        })}
      </span>
      <span className="font-medium text-foreground/90">{shortLabel}</span>
    </span>
  );
}

/** Compact icon-only chip for tight cards */
export function TechIconChip({ name }: { name: string }) {
  const def = ICONS[name];
  if (!def) return null;
  return (
    <span
      title={name}
      className="tech-badge-icon inline-flex h-6 w-6 items-center justify-center rounded-md border border-border/70"
      style={
        {
          "--tb-bg-light": def.bgLight,
          "--tb-bg-dark": def.bgDark,
          "--tb-fg-light": def.colorLight,
          "--tb-fg-dark": def.colorDark,
        } as React.CSSProperties
      }
    >
      {def.glyph({ className: "h-3.5 w-3.5" })}
    </span>
  );
}
