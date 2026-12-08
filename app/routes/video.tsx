import type { Route } from "./+types/video";
import { loadRules } from "../lib/rules.server";
import { RuleSetPage } from "../components/RuleSetPage";

export async function loader() {
  return loadRules("video");
}

export const meta: Route.MetaFunction = () => [
  { title: "Video kuralları · Speys" },
  {
    name: "description",
    content: "Speys'in ve Speys'te çalışan herkesin videolarda uyduğu kurallar: dikey videoda yazı ve güvenli alan.",
  },
];

export default function Video({ loaderData }: Route.ComponentProps) {
  return (
    <RuleSetPage name="video" rules={loaderData} claudeLine="Video işinden önce https://rules.speys.site/video.md adresindeki kuralları oku ve uy." />
  );
}
