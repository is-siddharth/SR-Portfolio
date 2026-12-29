import fs from "node:fs";
import path from "node:path";
import { withBasePath } from "./assetPath";

export type JournalCategory =
  | "Book Update"
  | "Idea & Hypothesis"
  | "Philosophy"
  | "Story"
  | "Visual Note";

export interface JournalPost {
  slug: string;
  title: string;
  date: string;
  category: JournalCategory;
  excerpt: string;
  readTime: string;
  image?: string;
  imageCaption?: string;
  contentHtml: string;
}

const JOURNAL_DIR = path.join(process.cwd(), "content", "journal");

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderInline(text: string): string {
  let out = escapeHtml(text);
  // Inline code
  out = out.replace(/`([^`]+)`/g, '<code class="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-accent">$1</code>');
  // Bold
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>');
  // Italic
  out = out.replace(/\*([^*]+)\*/g, '<em class="italic">$1</em>');
  // Links
  out = out.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noreferrer" class="underline decoration-accent/50 underline-offset-4 hover:text-accent">$1</a>'
  );
  return out;
}

/**
 * Lightweight, zero-dependency Markdown -> styled HTML converter
 * tailored for journal essays, notes, book stories, and embedded visuals.
 */
function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line)) {
      blocks.push('<hr class="my-6 border-border" />');
      i++;
      continue;
    }

    // Standalone image: ![alt](src)
    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const [, alt, src] = imgMatch;
      const resolvedSrc = withBasePath(src);
      blocks.push(
        `<figure class="my-6 overflow-hidden rounded-xl border border-border bg-surface p-2"><img src="${escapeHtml(resolvedSrc)}" alt="${escapeHtml(alt)}" class="w-full rounded-lg object-cover" />${
          alt
            ? `<figcaption class="px-2 pt-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">${escapeHtml(alt)}</figcaption>`
            : ""
        }</figure>`
      );
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,3})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = renderInline(headingMatch[2]);
      if (level === 1) {
        blocks.push(
          `<h3 class="mt-6 mb-2 font-serif text-3xl leading-snug text-foreground">${text}</h3>`
        );
      } else if (level === 2) {
        blocks.push(
          `<h4 class="mt-5 mb-2 font-serif text-2xl leading-snug text-foreground">${text}</h4>`
        );
      } else {
        blocks.push(
          `<h5 class="mt-4 mb-1.5 font-mono text-xs uppercase tracking-[0.16em] text-accent">${text}</h5>`
        );
      }
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        `<blockquote class="my-5 border-l-2 border-accent/60 pl-4 font-serif text-xl italic leading-relaxed text-foreground/85">${renderInline(quoteLines.join(" "))}</blockquote>`
      );
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        `<ul class="my-4 space-y-2 pl-5 list-disc text-foreground/85">${items
          .map((item) => `<li class="leading-relaxed">${renderInline(item)}</li>`)
          .join("")}</ul>`
      );
      continue;
    }

    // Paragraph (consume consecutive non-empty non-special lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith(">") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^!\[[^\]]*\]\([^)]+\)$/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      `<p class="my-4 text-[15px] leading-[1.8] text-foreground/85">${renderInline(paraLines.join(" "))}</p>`
    );
  }

  return blocks.join("\n");
}

function parseFrontmatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };

  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const val = line
      .slice(colon + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    if (key) meta[key] = val;
  }
  return { meta, body: match[2] };
}

export function getAllJournalPosts(): JournalPost[] {
  if (!fs.existsSync(JOURNAL_DIR)) return [];

  const files = fs
    .readdirSync(JOURNAL_DIR)
    .filter((file) => file.endsWith(".md") && file.toLowerCase() !== "readme.md");

  const posts: JournalPost[] = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(JOURNAL_DIR, file), "utf8");
    const { meta, body } = parseFrontmatter(raw);

    const words = body.trim().split(/\s+/).filter(Boolean).length;
    const computedReadTime = `${Math.max(1, Math.round(words / 180))} min read`;

    return {
      slug,
      title: meta.title || slug,
      date: meta.date || "2026-12-01",
      category: (meta.category as JournalCategory) || "Idea & Hypothesis",
      excerpt: meta.excerpt || "",
      readTime: meta.readTime || computedReadTime,
      image: meta.image ? withBasePath(meta.image) : undefined,
      imageCaption: meta.imageCaption || undefined,
      contentHtml: markdownToHtml(body),
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}
