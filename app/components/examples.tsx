import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

/**
 * Live "don't / do" pairs placed under a rule by `<!-- example: <id> -->` in `rules/ui.md`. They are real elements, not
 * pictures: hover, press and open them. Each one shows only what its rule is about.
 */
export function Example({ id }: { id: string }) {
  const example = EXAMPLES[id];
  if (!example) return null;
  return (
    <figure className="example">
      <div className="example-pair">
        <Side kind="dont" note={example.dontNote}>{example.dont}</Side>
        <Side kind="do" note={example.doNote}>{example.do}</Side>
      </div>
    </figure>
  );
}

function Side({ kind, note, children }: { kind: "do" | "dont"; note: string; children: ReactNode }) {
  return (
    <div className={`example-side example-${kind}`}>
      <div className="example-label">{kind === "do" ? "Olur" : "Olmaz"}</div>
      <div className="example-stage">{children}</div>
      <p className="example-note">{note}</p>
    </div>
  );
}

type Pair = { dont: ReactNode; dontNote: string; do: ReactNode; doNote: string };

/** A small window over the example's stage, closed by its button, Escape or a click outside. */
function Popup({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    ref.current?.querySelector("input")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="ex-overlay" onClick={onClose}>
      <div ref={ref} className="ex-dialog" role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="ex-dialog-title">{title}</div>
        {children}
      </div>
    </div>
  );
}

function InviteDo() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const close = () => {
    setOpen(false);
    setSent(false);
  };
  return (
    <div className="ex-card">
      <div className="ex-row">
        <span className="ex-title">Kişiler</span>
        <button type="button" className="ex-btn" onClick={() => setOpen(true)}>
          Davet et
        </button>
      </div>
      <PeopleList />
      <Popup open={open} onClose={close} title="Davet et">
        {sent ? (
          <>
            <p className="ex-muted">Bağlantı hazır, kopyalayıp gönder:</p>
            <div className="ex-input ex-mono">speys.app/d/7f3k2</div>
            <button type="button" className="ex-btn ex-btn-primary" onClick={close}>
              Tamam
            </button>
          </>
        ) : (
          <>
            <input className="ex-input" placeholder="Adı" />
            <button type="button" className="ex-btn ex-btn-primary" onClick={() => setSent(true)}>
              Bağlantı oluştur
            </button>
          </>
        )}
      </Popup>
    </div>
  );
}

function PeopleList() {
  return (
    <ul className="ex-list">
      <li>elif</li>
      <li>mert</li>
    </ul>
  );
}

function SettingsDo() {
  const [editing, setEditing] = useState(false);
  const [price, setPrice] = useState("750");
  const [draft, setDraft] = useState(price);
  return (
    <div className="ex-card">
      <div className="ex-row">
        <span className="ex-title">Ders ücreti</span>
        {!editing && (
          <button
            type="button"
            className="ex-btn"
            onClick={() => {
              setDraft(price);
              setEditing(true);
            }}
          >
            Düzenle
          </button>
        )}
      </div>
      {editing ? (
        <>
          <input className="ex-input" value={draft} onChange={(e) => setDraft(e.target.value)} inputMode="numeric" />
          <div className="ex-row ex-gap">
            <button type="button" className="ex-btn" onClick={() => setEditing(false)}>
              Vazgeç
            </button>
            <button
              type="button"
              className="ex-btn ex-btn-primary"
              onClick={() => {
                setPrice(draft);
                setEditing(false);
              }}
            >
              Kaydet
            </button>
          </div>
        </>
      ) : (
        <div className="ex-value">{price} ₺ / saat</div>
      )}
    </div>
  );
}

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

/** Search, drawn as what happens after typing, so the difference shows without touching it. */
function SearchDont() {
  return (
    <div className="ex-card">
      <div className="ex-url">/discover</div>
      <div className="ex-searchbtn ex-typed">
        <SearchIcon /> mobland<span className="ex-caret" />
      </div>
      <div className="ex-section">Sonuçlar</div>
      <div className="ex-posters" aria-hidden>
        <span className="ex-hit" />
        <span className="ex-hit" />
        <span />
      </div>
      <div className="ex-section">Popüler</div>
      <div className="ex-posters ex-cut" aria-hidden>
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function SearchDo() {
  return (
    <div className="ex-flow">
      <div className="ex-card ex-mini">
        <div className="ex-url">/discover</div>
        <div className="ex-searchbtn ex-tap">
          <SearchIcon /> Ara
        </div>
        <div className="ex-posters" aria-hidden>
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="ex-arrow" aria-hidden>→</div>
      <div className="ex-card ex-mini">
        <div className="ex-url">/search?q=mobland</div>
        <div className="ex-row ex-gap-start">
          <span className="ex-back">‹</span>
          <div className="ex-searchbtn ex-typed ex-grow">mobland</div>
        </div>
        <div className="ex-posters" aria-hidden>
          <span className="ex-hit" />
          <span className="ex-hit" />
          <span />
        </div>
      </div>
    </div>
  );
}

/**
 * A bottom sheet over a map, dragged with the pointer (mouse or finger). `anywhere`: the rule's way, the sheet moves from
 * any point on it while not fully open, scrolls when fully open, and comes down when pulled from the top of its content.
 * Without it, only the handle moves it.
 */
function SheetDemo({ anywhere }: { anywhere: boolean }) {
  const SNAPS = [10, 104, 186] as const;
  const [y, setY] = useState<number>(SNAPS[1]);
  const [settling, setSettling] = useState(true);
  const body = useRef<HTMLDivElement>(null);
  const drag = useRef<{ start: number; y0: number; scroll0: number; mode: "none" | "sheet" | "scroll" } | null>(null);

  const begin = (e: ReactPointerEvent, fromHandle: boolean) => {
    if (!fromHandle && !anywhere) return;
    e.stopPropagation();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    drag.current = { start: e.clientY, y0: y, scroll0: body.current?.scrollTop ?? 0, mode: fromHandle ? "sheet" : "none" };
    setSettling(false);
  };
  const move = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dy = e.clientY - d.start;
    if (d.mode === "none") {
      if (Math.abs(dy) < 4) return;
      const full = d.y0 <= SNAPS[0];
      // Content first: scrolled content, swiped down, goes back to its top before the sheet moves.
      d.mode = d.scroll0 > 0 && dy > 0 ? "scroll" : !full ? "sheet" : "scroll";
    }
    if (d.mode === "scroll" && body.current) {
      const target = d.scroll0 - dy;
      if (target > 0) {
        body.current.scrollTop = target;
        return;
      }
      body.current.scrollTop = 0;
      if (dy > 0) {
        // Top reached: the rest of the swipe moves the sheet.
        d.mode = "sheet";
        d.start = e.clientY + target;
        d.y0 = y;
      }
      return;
    }
    if (d.mode === "sheet") setY(Math.min(SNAPS[2], Math.max(SNAPS[0], d.y0 + e.clientY - d.start)));
  };
  const end = () => {
    const d = drag.current;
    drag.current = null;
    setSettling(true);
    if (d?.mode === "sheet") setY((at) => SNAPS.reduce((best, s) => (Math.abs(s - at) < Math.abs(best - at) ? s : best)));
  };

  return (
    <div className="ex-center">
      <div className="ex-sheet-screen">
        <div className="ex-sheet-map" />
        <div
          className="ex-sheet"
          style={{ transform: `translateY(${y}px)`, transition: settling ? "transform 0.25s ease-out" : "none" }}
          onPointerDown={(e) => begin(e, false)}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
        >
          <div className="ex-sheet-handle" onPointerDown={(e) => begin(e, true)}>
            <span />
          </div>
          <div className="ex-sheet-title">Köşe Kahvecisi</div>
          <div ref={body} className="ex-sheet-body">
            {["Açık · 23.00'e kadar", "Kahve, tatlı, çalışma", "Wi-Fi, priz", "Bahçe", "Sessiz", "Kart geçer", "Otopark yok", "Hafta sonu kahvaltı"].map(
              (line) => (
                <div key={line} className="ex-sheet-row">
                  {line}
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** A short to-do list whose rows can be moved to tomorrow: gone at once, or left in place saying so, with an undo. */
function VanishDemo({ stay }: { stay: boolean }) {
  const all = ["Faturayı öde", "Sunumu bitir", "Ekmek al"];
  const [moved, setMoved] = useState<string[]>([]);
  // Done: a moved row folds away after a few seconds (shorter here than in an app, so the demo can be watched).
  const [gone, setGone] = useState<string[]>([]);
  const rows = (stay ? all : all.filter((x) => !moved.includes(x))).filter((x) => !gone.includes(x));
  return (
    <div className="ex-card">
      {rows.map((x) =>
        moved.includes(x) ? (
          <VanishMovedRow
            key={x}
            title={x}
            onUndo={() => setMoved((m) => m.filter((y) => y !== x))}
            onGone={() => setGone((g) => [...g, x])}
          />
        ) : (
          <div key={x} className="ex-row ex-gap-start">
            <span className="ex-grow">{x}</span>
            <button type="button" className="ex-btn" onClick={() => setMoved((m) => [...m, x])}>
              Yarına taşı
            </button>
          </div>
        ),
      )}
      {rows.length === 0 && <p className="ex-muted">Liste boş.</p>}
      {(stay ? gone.length > 0 : moved.length > 0) && (
        <button
          type="button"
          className="ex-btn"
          onClick={() => {
            setMoved([]);
            setGone([]);
          }}
        >
          Baştan
        </button>
      )}
    </div>
  );
}

function VanishMovedRow({ title, onUndo, onGone }: { title: string; onUndo: () => void; onGone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || leaving) return;
    const timer = window.setTimeout(() => setLeaving(true), 4000);
    return () => window.clearTimeout(timer);
  }, [held, leaving]);
  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(onGone, 350);
    return () => window.clearTimeout(timer);
  }, [leaving, onGone]);
  return (
    <div
      className="ex-row ex-gap-start ex-moved"
      style={{ transition: "opacity 0.35s ease", opacity: leaving ? 0 : undefined }}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
    >
      <span className="ex-grow">
        <span className="ex-muted">{title}</span>
        <span className="ex-url ex-moved-note">Yarına taşındı</span>
      </span>
      <button type="button" className="ex-btn" onClick={onUndo}>
        Geri al
      </button>
    </div>
  );
}

/**
 * A sideways strip of cards that snap into place. Not fixed: the cards spill a few pixels below (a ring, a shadow, a
 * padding), and with `overflow-x: auto` alone the strip scrolls up and down too; snapping has no `scroll-padding`, so the
 * first card is pulled to the edge and the strip's start space is gone. Fixed: `overflow-y: hidden`, the cards fit
 * inside, `scroll-padding` keeps the start space.
 */
function StripDemo({ fixed }: { fixed: boolean }) {
  return (
    <div
      className="ex-card"
      style={{
        flexDirection: "row",
        height: 92,
        overflowX: "auto",
        overflowY: fixed ? "hidden" : undefined,
        overscrollBehaviorX: fixed ? "contain" : undefined,
        scrollbarWidth: fixed ? "none" : undefined,
        scrollSnapType: "x mandatory",
        scrollPaddingInline: fixed ? "0.8rem" : undefined,
      }}
    >
      {["Sayılar", "Kesirler", "Grafikler", "Ölçme"].map((x) => (
        <div
          key={x}
          className="ex-card"
          style={{ position: "relative", top: fixed ? 0 : 6, flex: "0 0 7.5rem", height: fixed ? 62 : 70, justifyContent: "center", scrollSnapAlign: "start" }}
        >
          <span className="ex-title">{x}</span>
        </div>
      ))}
    </div>
  );
}

const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const foldTr = (x: string) => x.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** A month chosen from a long list: scrolled to (don't) or typed into (do). */
function MonthPick({ typed }: { typed: boolean }) {
  const [value, setValue] = useState(0);
  const [text, setText] = useState(MONTHS[0]);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const q = foldTr(query.trim());
  const shown = MONTHS.map((m, i) => ({ m, i })).filter(
    ({ m, i }) => !typed || !q || foldTr(m).includes(q) || String(i + 1).startsWith(q),
  );
  const pick = (i: number) => {
    setValue(i);
    setText(MONTHS[i]);
    setQuery("");
    setOpen(false);
  };
  return (
    <div className="ex-card" style={{ position: "relative" }}>
      <span className="ex-title">Doğum günü</span>
      {typed ? (
        <input
          className="ex-input"
          value={text}
          onFocus={(e) => {
            e.target.select();
            setOpen(true);
          }}
          onBlur={() => {
            setOpen(false);
            setText(MONTHS[value]);
            setQuery("");
          }}
          onChange={(e) => {
            setText(e.target.value);
            setQuery(e.target.value);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && shown[0]) {
              e.preventDefault();
              pick(shown[0].i);
            }
          }}
          aria-label="Ay"
        />
      ) : (
        <button type="button" className="ex-input" style={{ textAlign: "left", cursor: "pointer" }} onClick={() => setOpen((o) => !o)}>
          {MONTHS[value]} ▾
        </button>
      )}
      {open && (
        <ul className="ex-list" style={{ maxHeight: 112, overflowY: "auto", border: "1px solid var(--border)", borderRadius: 8, padding: "0.3rem 0.5rem" }}>
          {shown.map(({ m, i }) => (
            <li key={m}>
              <button
                type="button"
                className="ex-bare"
                style={{ cursor: "pointer", textAlign: "left", color: i === value ? "var(--text)" : undefined }}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(i)}
              >
                {m}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Both states at once: as it stands and with the pointer over it. */
function HoverStates({ flip }: { flip: boolean }) {
  return (
    <div className="ex-card ex-center ex-states">
      <div className="ex-state">
        <button type="button" className="ex-btn">Yol tarifi</button>
        <span className="ex-url">normal</span>
      </div>
      <div className="ex-state">
        <button type="button" className={`ex-btn ${flip ? "ex-flipped" : "ex-toned"}`}>Yol tarifi</button>
        <span className="ex-url">üzerine gelince</span>
      </div>
    </div>
  );
}

const PeopleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <circle cx="8" cy="8" r="3.5" />
    <circle cx="16.5" cy="9" r="3" />
    <path d="M2 20c0-3.5 2.7-6 6-6s6 2.5 6 6zM13 20c.2-2.4 1.2-4.3 3.5-4.3 2.6 0 4.5 2 4.5 4.3z" />
  </svg>
);

const EXAMPLES: Record<string, Pair> = {
  combobox: {
    dont: <MonthPick typed={false} />,
    dontNote: "Aralık için liste açılır, on bir ayın altına kaydırılır.",
    do: <MonthPick typed />,
    doNote: "Kutuya \"ara\" ya da \"12\" yazılır, Enter; liste yazdıkça daralır.",
  },
  edit: {
    dont: (
      <div className="ex-card">
        <span className="ex-title">Ders ücreti</span>
        <input className="ex-input" defaultValue="750" />
      </div>
    ),
    dontNote: "Açılışta kutu: göz atan kişi yanlışlıkla değiştirir, ekran form yığını gibi durur.",
    do: <SettingsDo />,
    doNote: "Önce okunur değer; Düzenle ile kutu, Kaydet / Vazgeç ile geri.",
  },
  popup: {
    dont: (
      <div className="ex-card">
        <span className="ex-title">Kişiler</span>
        <div className="ex-inline-form">
          <input className="ex-input" placeholder="Adı" />
          <button type="button" className="ex-btn">Davet et</button>
        </div>
        <PeopleList />
      </div>
    ),
    dontNote: "Kısa iş sayfaya gömülü: listeyi iter, her zaman orada durur.",
    do: <InviteDo />,
    doNote: "Sayfada yalnızca düğme; soru da sonuç da pencerede.",
  },
  search: {
    dont: <SearchDont />,
    dontNote: "Yazınca sonuçlar Keşfet'in içine dökülür; adres hâlâ /discover, geri tuşu ya da paylaşılan bağlantı aramayı bilmez.",
    do: <SearchDo />,
    doNote: "Keşfet'te kutu gibi görünen düğme; dokununca arama kendi sayfasında, kendi adresinde açılır.",
  },
  slop: {
    dont: (
      <div className="ex-card ex-center">
        <span className="ex-caps">YENİ ÖZELLİK</span>
        <button type="button" className="ex-pill">
          <span aria-hidden>✨</span> Hemen Başla
        </button>
      </div>
    ),
    dontNote: "Büyük harfli aralıklı etiket, hap düğme, süs parıltı: her yapay zekâ sayfasında aynı.",
    do: (
      <div className="ex-card ex-center">
        <span className="ex-muted">Yeni: menüye fotoğraf</span>
        <button type="button" className="ex-btn ex-btn-primary">
          Menüyü aç
        </button>
      </div>
    ),
    doNote: "Düz etiket, düz dolu düğme, ne yaptığını söyleyen metin.",
  },
  hover: {
    dont: <HoverStates flip />,
    dontNote: "Üzerine gelince düğme başka bir düğmeye dönüşüyor.",
    do: <HoverStates flip={false} />,
    doNote: "Üzerine gelince zemin hafifçe tonlanır, karakter aynı kalır.",
  },
  accent: {
    dont: (
      <div className="ex-card ex-accent-border">
        <div className="ex-row ex-gap-start">
          <span className="ex-tile ex-tile-soft">
            <PeopleIcon />
          </span>
          <span className="ex-title">Birlikte oyna</span>
        </div>
      </div>
    ),
    dontNote: "Renkli çerçeve kartı listeden koparır, seçili ya da hata gibi okunur.",
    do: (
      <div className="ex-card">
        <div className="ex-row ex-gap-start">
          <span className="ex-tile">
            <PeopleIcon />
          </span>
          <span className="ex-title">Birlikte oyna</span>
        </div>
      </div>
    ),
    doNote: "Kenarlık nötr; öne çıkaran dolu ikon karosu.",
  },
  inputfocus: {
    dont: <input className="ex-input ex-input-accent" defaultValue="Faturayı gönder" readOnly />,
    dontNote: "Yazarken çerçeve turuncuya dönüyor; kutu sayfadan kopuyor, hata gibi duruyor.",
    do: <input className="ex-input ex-input-on" defaultValue="Faturayı gönder" readOnly />,
    doNote: "Yazarken çerçeve gri tonlarında biraz belirginleşiyor; gerisini imleç söylüyor.",
  },
  sheet: {
    dont: <SheetDemo anywhere={false} />,
    dontNote: "Yalnızca üstteki tutamaktan çekiliyor; içeriğin üstünden sürükleyince hiçbir şey olmuyor.",
    do: <SheetDemo anywhere />,
    doNote: "Her yerinden: tam açık değilken sheet'i taşır, tam açıkken içerik kayar, en baştan aşağı çekince iner.",
  },
  vanish: {
    dont: <VanishDemo stay={false} />,
    dontNote: "Taşıyınca satır anında yok oluyor; nereye gittiği de geri almak da belirsiz.",
    do: <VanishDemo stay />,
    doNote: "Satır yerinde soluk kalır, nereye gittiğini söyler, Geri al hazır; birkaç saniye sonra (uygulamada ~10 sn) yavaşça çıkar, imleç üstündeyken bekler.",
  },
  strip: {
    dont: <StripDemo fixed={false} />,
    dontNote: "Yalnız overflow-x: auto, scroll-padding yok. Şerit yukarı aşağı da kıpırdıyor, altta çubuk; kaydırıp bırakınca kart kenara yapışıyor, baştaki boşluk gidiyor.",
    do: <StripDemo fixed />,
    doNote: "overflow-y: hidden ve iç boşluk kadar scroll-padding: yalnız yana kayar, çubuk yok, kart hep baştaki boşlukla oturur.",
  },
  phone: {
    dont: (
      <div className="ex-center ex-tall">
        <div className="ex-phone ex-phone-squat">
          <div className="ex-phone-screen" />
        </div>
      </div>
    ),
    dontNote: "Bodur telefon, durum çubuğu yok, ekran kırpılmış.",
    do: (
      <div className="ex-center ex-tall">
        <div className="ex-phone">
          <div className="ex-phone-screen">
            <div className="ex-status">
              <span>9:41</span>
              <span className="ex-island" />
              <span>●●●</span>
            </div>
            <div className="ex-appbar" />
            <div className="ex-tabbar" />
          </div>
        </div>
      </div>
    ),
    doNote: "Gerçek oran (~19.5:9), durum çubuğu, uygulamanın üst ve alt çubuğu.",
  },
};
