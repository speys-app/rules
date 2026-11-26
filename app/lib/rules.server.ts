import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Marked } from "marked";

/**
 * `ui-rules.md` is the source: Claude reads it as it is, the site is drawn from it. A line `<!-- example: <id> -->`
 * between blocks places a live example (`components/examples.tsx`) there; on GitHub and for Claude it is invisible.
 */
export type Block = { kind: "html"; html: string } | { kind: "example"; id: string };
export type Section = { id: string; title: string; blocks: Block[] };
export type Rules = { title: string; intro: Block[]; sections: Section[] };

const TR: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };

export function slug(text: string) {
  return text
    .toLocaleLowerCase("tr")
    .replace(/[çğıöşüâîû]/g, (c) => TR[c] ?? c)
    .replace(/^\d+\.\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const marked = new Marked({
  renderer: {
    heading({ tokens, depth }) {
      const inner = this.parser.parseInline(tokens);
      const plain = inner.replace(/<[^>]+>/g, "");
      return `<h${depth} id="${slug(plain)}">${inner}</h${depth}>\n`;
    },
  },
});

const EXAMPLE = /^<!--\s*example:\s*([a-z0-9-]+)\s*-->$/m;

function toBlocks(md: string): Block[] {
  const blocks: Block[] = [];
  for (const part of md.split(/(^<!--\s*example:\s*[a-z0-9-]+\s*-->$)/m)) {
    const m = part.match(EXAMPLE);
    if (m) blocks.push({ kind: "example", id: m[1] });
    else if (part.trim()) blocks.push({ kind: "html", html: marked.parse(part, { async: false }) });
  }
  return blocks;
}

export async function loadRules(): Promise<Rules> {
  const md = await readFile(join(process.cwd(), "ui-rules.md"), "utf8");
  const [head, ...rest] = md.split(/^## /m);
  const title = head.match(/^# (.+)$/m)?.[1] ?? "Arayüz kuralları";
  const intro = toBlocks(head.replace(/^# .+$/m, "").replace(/^---\s*$/gm, ""));
  const sections = rest.map((chunk) => {
    const [first, ...body] = chunk.split("\n");
    const heading = first.trim();
    return {
      id: slug(heading),
      title: heading,
      blocks: toBlocks(body.join("\n").replace(/^---\s*$/gm, "")),
    };
  });
  return { title, intro, sections };
}
