import type { Route } from "./+types/index";
import { listRuleSets } from "../lib/rules.server";

const REPO = "https://github.com/speys-app/rules";

export async function loader() {
  return { sets: await listRuleSets() };
}

export const meta: Route.MetaFunction = () => [
  { title: "Kurallar · Speys" },
  { name: "description", content: "Speys'te iş yapan herkesin ve Claude'un uyduğu kurallar." },
];

export default function Index({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <header className="topbar">
        <div className="topbar-in">
          <a href="/" className="brand">
            <img src="/favicon.svg" alt="Speys" width={28} height={28} />
            <span>Kurallar</span>
          </a>
          <nav className="toplinks">
            <a href={REPO}>GitHub</a>
          </nav>
        </div>
      </header>
      <main className="page index">
        <h1>Kurallar</h1>
        <p className="lead">Speys'te iş yapan herkesin ve Claude'un uyduğu kurallar. Her set bir Markdown dosyası; Claude'a adresini vermek yeter.</p>
        <ul className="sets">
          {loaderData.sets.map((s) => (
            <li key={s.name}>
              <a href={`/${s.name}`}>
                <span className="set-path">/{s.name}</span>
                <span className="set-title">{s.title}</span>
                <span className="set-summary">{s.summary}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
