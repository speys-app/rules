import { type RouteConfig, index, route } from "@react-router/dev/routes";

// One page per rule set in `rules/`: `/ui` now, later `/security`, `/system`. Add the route and the prerender entry.
export default [index("routes/index.tsx"), route("ui", "routes/ui.tsx")] satisfies RouteConfig;
