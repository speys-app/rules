import type { Route } from "./+types/system";
import { loadRules } from "../lib/rules.server";
import { RuleSetPage } from "../components/RuleSetPage";

export async function loader() {
  return loadRules("system");
}

export const meta: Route.MetaFunction = () => [
  { title: "Sistem kuralları · Speys" },
  {
    name: "description",
    content: "Speys'in ve Speys'te çalışan herkesin kod ve teknik yapı kuralları: adlandırma, uygulamalar arası sözleşmeler.",
  },
];

export default function System({ loaderData }: Route.ComponentProps) {
  return (
    <RuleSetPage name="system" rules={loaderData} claudeLine="Kod işinden önce https://rules.speys.site/system.md adresindeki kuralları oku ve uy." />
  );
}
