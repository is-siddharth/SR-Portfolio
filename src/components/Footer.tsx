import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-xs text-subtle sm:flex-row sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="font-serif text-base text-foreground">
            {PROFILE.name}
          </span>
          <span>·</span>
          <span>© 2026</span>
        </div>
        <div className="font-mono text-[11px]">
          Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion
        </div>
      </div>
    </footer>
  );
}
