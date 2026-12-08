# Speys kuralları

Speys'te iş yapan herkesin ve Claude'un uyduğu kurallar: [rules.speys.site](https://rules.speys.site).

| set | sayfa | kaynak |
|---|---|---|
| Arayüz | [rules.speys.site/ui](https://rules.speys.site/ui) | [`rules/ui.md`](rules/ui.md) |
| Sistem (adlandırma, uygulamalar arası sözleşmeler) | [rules.speys.site/system](https://rules.speys.site/system) | [`rules/system.md`](rules/system.md) |
| Video (dikey video, yazı ve güvenli alan) | [rules.speys.site/video](https://rules.speys.site/video) | [`rules/video.md`](rules/video.md) |

- **Kaynak** `rules/<ad>.md`. Kurallar yalnızca orada yazılır; site onlardan üretilir, ham dosya `rules.speys.site/<ad>.md`.
- **Claude ile:** projenin `CLAUDE.md`'sine ya da isteme şu satırı ekle:
  `Arayüz işinden önce https://rules.speys.site/ui.md adresindeki kuralları oku ve uy.`
- **Canlı örnek:** kuralın altına `<!-- example: <id> -->` satırı, örneğin kendisi `app/components/examples.tsx`'te
  (`EXAMPLES`): bir "olmaz" ve bir "olur", gerçek öğelerle.
- **Yeni set** (`/security`…): `rules/<ad>.md`, `app/routes/<ad>.tsx` (`RuleSetPage`), `app/routes.ts`'e rota, `react-router.config.ts`'e prerender.
- **Katkı:** yeni kural ya da düzeltme PR ile; biçim: kural, kısa gerekçe, tarih ve olay.

## Geliştirme

bun, React Router (statik prerender), Vite, Tailwind; yayın Cloudflare Workers statik varlık.

| komut | ne |
|---|---|
| `bun install` | bağımlılıklar |
| `bun run dev` | önizleme, http://localhost:5480 |
| `bun run typecheck` | tip denetimi |
| `bun run deploy` | build + Cloudflare (rules.speys.site) |
