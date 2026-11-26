import type { Route } from "./+types/home";
import { loadRules, type Block } from "../lib/rules.server";
import { Example } from "../components/examples";

const REPO = "https://github.com/speys-app/ui-rules";

export async function loader() {
  return loadRules();
}

export const meta: Route.MetaFunction = () => [
  { title: "Arayüz kuralları · Speys" },
  {
    name: "description",
    content: "Speys'in ve Speys'te çalışan herkesin arayüz kuralları: her kural, neden çıktığı ve canlı bir olmaz / olur örneği.",
  },
];

function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) =>
    b.kind === "example" ? <Example key={i} id={b.id} /> : <div key={i} className="prose" dangerouslySetInnerHTML={{ __html: b.html }} />,
  );
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { title, intro, sections } = loaderData;
  return (
    <>
      <header className="topbar">
        <div className="topbar-in">
          <a href="/" className="brand">
            <img src="/favicon.svg" alt="Speys" width={28} height={28} />
            <span>{title}</span>
          </a>
          <nav className="toplinks">
            <a href="/ui-rules.md">Markdown</a>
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
              Claude'a vermek için: <code>Arayüz işinden önce https://ui.speys.site/ui-rules.md adresindeki kuralları oku ve uy.</code>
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
