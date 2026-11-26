# Speys arayüz kuralları

Speys'in, müşteri sitelerinin ve Speys'te çalışan herkesin arayüz kuralları: [ui.speys.site](https://ui.speys.site).

- **Kaynak:** [`ui-rules.md`](ui-rules.md). Kurallar yalnızca burada yazılır; site bundan üretilir.
- **Claude ile:** projenin `CLAUDE.md`'sine ya da isteme şu satırı ekle:
  `Arayüz işinden önce https://ui.speys.site/ui-rules.md adresindeki kuralları oku ve uy.`
- **Canlı örnek:** kuralın altına `<!-- example: <id> -->` satırı, örneğin kendisi `app/components/examples.tsx`'te
  (`EXAMPLES`): bir "olmaz" ve bir "olur", gerçek öğelerle.
- **Katkı:** yeni kural ya da düzeltme PR ile; biçim: kural, kısa gerekçe, tarih ve olay.

## Geliştirme

bun, React Router (statik prerender), Vite, Tailwind; yayın Cloudflare Workers statik varlık.

| komut | ne |
|---|---|
| `bun install` | bağımlılıklar |
| `bun run dev` | önizleme, http://localhost:5480 |
| `bun run typecheck` | tip denetimi |
| `bun run deploy` | build + Cloudflare (ui.speys.site) |
