# Speys arayüz kuralları: çalışma kuralları

- Kaynak `ui-rules.md`; site (`app/`) onu build'de okur. Kural metni sitenin koduna yazılmaz.
- Yeni kural: doğru bölüme, biçim "kural, kısa gerekçe, *(tarih, olay)*". Kişisel ya da müşteri verisi, iç yol yazılmaz:
  depo açık kaynak.
- Örnek eklemek: `app/components/examples.tsx` → `EXAMPLES`'a `{ dont, dontNote, do, doNote }`, md'de kuralın altına
  `<!-- example: <id> -->` (boş satırlarla, liste maddeleri arasında).
- Site kendi kurallarına uyar: koyu varsayılan + açık, tek vurgu, nötr kenarlık, hafif hover, logo bir kez.
- Production build çalıştırılmaz; kontrol `bun run dev` ve VS Code tanılamaları.
