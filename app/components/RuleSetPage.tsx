import type { Block, loadRules } from "../lib/rules.server";
import { Example } from "./examples";

const REPO = "https://github.com/speys-app/rules";

type RuleSet = Awaited<ReturnType<typeof loadRules>>;

function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) =>
    b.kind === "example" ? <Example key={i} id={b.id} /> : <div key={i} className="prose" dangerouslySetInnerHTML={{ __html: b.html }} />,
  );
}

/** A rule set's page: `rules/<name>.md` drawn with its sections, examples and the line to give Claude. */
export function RuleSetPage({ name, rules, claudeLine }: { name: string; rules: RuleSet; claudeLine: string }) {
  const { title, intro, sections } = rules;
  return (
    <>
      <header className="topbar">
        <div className="topbar-in">
          <a href="/" className="brand">
            <img src="/favicon.svg" alt="Speys" width={28} height={28} />
            <span>Kurallar</span>
          </a>
          <nav className="toplinks">
            <a href={`/${name}.md`}>Markdown</a>
            <a href={REPO}>GitHub</a>
          </nav>
        </div>
      </header>

      <div className="layout">
        <aside className="toc" aria-label="Bölümler">
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title.replace(/^\d+\.\s*/, "")}</a>
              </li>
            ))}
          </ol>
        </aside>

        <main className="page">
          <h1>{title}</h1>
          <Blocks blocks={intro} />
          <div className="for-claude">
            <p>
              Claude'a vermek için: <code>{claudeLine}</code>
            </p>
          </div>
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.title}</h2>
              <Blocks blocks={s.blocks} />
            </section>
          ))}
          <footer className="foot">
            Speys · Kaynak <a href={REPO}>GitHub</a>'da, açık kaynak. Yeni kural önerisi için PR aç.
          </footer>
        </main>
      </div>
    </>
  );
}
