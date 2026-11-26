import type { Config } from "@react-router/dev/config";

// No server: the page becomes static HTML at build time, like the customer sites (Corner Stone, Esnaf Kanat).
// `ui-rules.md` is read in the loader during the build; the browser gets only the rendered page.
export default {
  ssr: false,
  prerender: ["/"],
} satisfies Config;
