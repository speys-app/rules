import { type RouteConfig, index, route } from "@react-router/dev/routes";

// One page per rule set in `rules/` (`/ui`, `/system`, `/video`; later `/security`). Add the route and the prerender entry; the page
// itself is `components/RuleSetPage`.
export default [index("routes/index.tsx"), route("ui", "routes/ui.tsx"), route("system", "routes/system.tsx"), route("video", "routes/video.tsx")] satisfies RouteConfig;
