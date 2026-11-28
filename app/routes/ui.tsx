import type { Route } from "./+types/ui";
import { loadRules } from "../lib/rules.server";
import { RuleSetPage } from "../components/RuleSetPage";

export async function loader() {
  return loadRules("ui");
}

export const meta: Route.MetaFunction = () => [
  { title: "Arayüz kuralları · Speys" },
  {
    name: "description",
    content: "Speys'in ve Speys'te çalışan herkesin arayüz kuralları: her kural, neden çıktığı ve canlı bir olmaz / olur örneği.",
  },
];

export default function Ui({ loaderData }: Route.ComponentProps) {
  return (
    <RuleSetPage name="ui" rules={loaderData} claudeLine="Arayüz işinden önce https://rules.speys.site/ui.md adresindeki kuralları oku ve uy." />
  );
}
