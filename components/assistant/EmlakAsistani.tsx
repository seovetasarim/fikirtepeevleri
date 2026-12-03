"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT } from "@/data/company";
import { analyse, describe, detectIntent, fmtTL, listHref, loan, marketHref, search, type Analysis, type Criteria, type MarketListing } from "@/lib/assistant";
import Icon, { type IconName } from "../Icon";
import RobotAvatar from "./RobotAvatar";

type Msg =
  | { id: number; from: "user"; text: string }
  | { id: number; from: "bot"; text: string; kind?: "welcome" }
  | { id: number; from: "bot"; kind: "results"; c: Criteria; total: number; items: MarketListing[] }
  | { id: number; from: "bot"; kind: "analysis"; c: Criteria; data: Analysis[] }
  | { id: number; from: "bot"; kind: "loan"; price?: number }
  | { id: number; from: "bot"; kind: "contact" }
  | { id: number; from: "bot"; kind: "ai"; text: string; cards: AiCard[]; total: number; more?: string };

type AiCard = { id: number; href: string; image: string; title: string; price: number; kind: string; rooms: string | null; area: number; hood: string };

/** Yapay zeka (Vercel'de OPENAI_API_KEY + NEXT_PUBLIC_ASISTAN_AI=1) */
const AI = process.env.NEXT_PUBLIC_ASISTAN_AI === "1";

/** **kalın**, satır sonları ve "- " maddeleri */
function Rich({ text }: { text: string }) {
  const inline = (line: string, k: number) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? <b key={`${k}-${i}`}>{part.slice(2, -2)}</b> : <span key={`${k}-${i}`}>{part}</span>,
    );
  const lines = text.split(/\n+/).filter((l) => l.trim());
  return (
    <>
      {lines.map((l, i) =>
        /^\s*([-•*]|\d+[.)])\s+/.test(l) ? (
          <p key={i} className="ea-li-line">
            <i>•</i> {inline(l.replace(/^\s*([-•*]|\d+[.)])\s+/, ""), i)}
          </p>
        ) : (
          <p key={i}>{inline(l, i)}</p>
        ),
      )}
    </>
  );
}

function AiAnswer({ m }: { m: Extract<Msg, { kind: "ai" }> }) {
  return (
    <div className={`ea-bubble${m.cards.length ? " wide" : ""} ea-ai`}>
      <Rich text={m.text} />
      {m.cards.length > 0 && (
        <div className="ea-list">
          {m.cards.map((l) => (
            <a key={l.id} className="ea-li" href={l.href}>
              <img src={l.image} alt="" loading="lazy" />
              <span>
                <b>{l.title}</b>
                <small>{[l.rooms, l.area ? `${l.area} m²` : "", l.hood].filter(Boolean).join(" · ")}</small>
                <strong>
                  {fmtTL(l.price)}
                  {l.kind === "kiralik" ? " / ay" : ""}
                </strong>
              </span>
            </a>
          ))}
        </div>
      )}
      {m.total > m.cards.length && m.more && (
        <a className="ea-more" href={m.more}>
          Tüm sonuçları gör ({m.total}) <Icon name="arrowRight" size={14} />
        </a>
      )}
    </div>
  );
}

/** sohbet geçmişini yapay zekaya metin olarak aktar */
function toHistory(msgs: Msg[]) {
  return msgs
    .map((m) => {
      if (m.from === "user") return { role: "user", content: m.text };
      if ("kind" in m && m.kind === "ai") return { role: "assistant", content: m.text };
      if ("kind" in m && m.kind === "results") return { role: "assistant", content: `(${m.total} ilan listelendi: ${describe(m.c)})` };
      if (!("kind" in m) || m.kind === "welcome") return { role: "assistant", content: (m as { text: string }).text };
      return null;
    })
    .filter(Boolean) as { role: string; content: string }[];
}

const OPTIONS: { icon: IconName; text: string; ask: string }[] = [
  { icon: "home", text: "Size uygun ev ilanları bulabilirim", ask: "Bana uygun ev ilanları bul" },
  { icon: "search", text: "Bölge, fiyat ve özelliklere göre arama yaparım", ask: "Bölge ve fiyata göre arama yapmak istiyorum" },
  { icon: "trendUp", text: "Piyasa ve fiyat analizi sunabilirim", ask: "Fikirtepe fiyat analizi" },
  { icon: "housePercent", text: "Kredi ve yatırım hakkında bilgi verebilirim", ask: "Kredi hesapla" },
  { icon: "calendarCheck", text: "Randevu ve iletişim konusunda yardımcı olurum", ask: "Randevu almak istiyorum" },
];

const KEY = "fe-asistan-v1";
let seq = 1;

function LoanCalc({ price }: { price?: number }) {
  const [p, setP] = useState(String(price ?? 5_000_000));
  const [down, setDown] = useState("30");
  const [months, setMonths] = useState("120");
  const [rate, setRate] = useState("2.79");
  const P = Number(p.replace(/\D/g, "")) || 0;
  const principal = P * (1 - (Number(down) || 0) / 100);
  const r = loan(principal, Number(rate.replace(",", ".")) || 0, Number(months) || 1);
  return (
    <div className="ea-card ea-loan">
      <b className="ea-card-t">
        <Icon name="calculator" size={16} /> Kredi Hesaplama
      </b>
      <label>
        Ev fiyatı (TL)
        <input inputMode="numeric" value={Number(p.replace(/\D/g, "") || 0).toLocaleString("tr-TR")} onChange={(e) => setP(e.target.value)} />
      </label>
      <div className="ea-row3">
        <label>
          Peşinat %
          <input inputMode="numeric" value={down} onChange={(e) => setDown(e.target.value.replace(/\D/g, "").slice(0, 2))} />
        </label>
        <label>
          Vade (ay)
          <select value={months} onChange={(e) => setMonths(e.target.value)}>
            {[12, 24, 36, 60, 84, 120, 180, 240].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
        <label>
          Aylık faiz %
          <input inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} />
        </label>
      </div>
      <dl>
        <div>
          <dt>Kredi tutarı</dt>
          <dd>{fmtTL(principal)}</dd>
        </div>
        <div className="hl">
          <dt>Aylık taksit</dt>
          <dd>{fmtTL(r.pay)}</dd>
        </div>
        <div>
          <dt>Toplam geri ödeme</dt>
          <dd>{fmtTL(r.total)}</dd>
        </div>
      </dl>
      <small>Faiz oranını kendi bankanızın güncel oranıyla değiştirin. Sonuç bilgilendirme amaçlıdır.</small>
    </div>
  );
}

function Results({ m }: { m: Extract<Msg, { kind: "results" }> }) {
  if (!m.total)
    return (
      <div className="ea-bubble">
        <p>
          <b>{describe(m.c)}</b> için şu an yayında ilan bulamadım. Kriterleri biraz genişletmeyi deneyin (ör. bütçe ya da oda sayısı) ya da size uygun ilan çıktığında haber verelim diye{" "}
          <a href={`https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
            WhatsApp&apos;tan
          </a>{" "}
          yazın.
        </p>
      </div>
    );
  return (
    <div className="ea-bubble wide">
      <p>
        <b>{describe(m.c)}</b> için <b>{m.total}</b> ilan buldum{m.total > m.items.length ? `, ilk ${m.items.length} tanesi:` : ":"}
      </p>
      <div className="ea-list">
        {m.items.map((l) => (
          <a key={l.id} className="ea-li" href={marketHref(l)}>
            <img src={l.image} alt="" loading="lazy" />
            <span>
              <b>{l.title}</b>
              <small>
                {[l.rooms, l.area ? `${l.area} m²` : "", l.hood].filter(Boolean).join(" · ")}
              </small>
              <strong>
                {fmtTL(l.price)}
                {l.kind === "kiralik" ? " / ay" : ""}
              </strong>
            </span>
          </a>
        ))}
      </div>
      <a className="ea-more" href={listHref(m.c)}>
        Tüm sonuçları gör <Icon name="arrowRight" size={14} />
      </a>
    </div>
  );
}

function AnalysisView({ m }: { m: Extract<Msg, { kind: "analysis" }> }) {
  if (!m.data.length)
    return (
      <div className="ea-bubble">
        <p>Bu kriterlerde analiz yapacak kadar ilan yok. Bölgeyi ya da oda sayısını değiştirip tekrar sorabilirsiniz.</p>
      </div>
    );
  const where = m.c.hood ?? m.c.district ?? "Sitedeki tüm ilanlar";
  return (
    <div className="ea-bubble wide">
      <p>
        <b>{where}</b> için yayındaki ilanlara göre güncel durum:
      </p>
      {m.data.map((a) => (
        <div key={a.label} className="ea-card">
          <b className="ea-card-t">
            <Icon name="barChart" size={16} /> {a.label} · {a.count} ilan
          </b>
          <dl>
            <div className="hl">
              <dt>Ortalama fiyat</dt>
              <dd>
                {fmtTL(a.avg)}
                {a.label === "Kiralık" ? " / ay" : ""}
              </dd>
            </div>
            {a.avgM2 > 0 && (
              <div>
                <dt>Ortalama m² fiyatı</dt>
                <dd>{fmtTL(a.avgM2)}</dd>
              </div>
            )}
            <div>
              <dt>En düşük – en yüksek</dt>
              <dd>
                {fmtTL(a.min)} – {fmtTL(a.max)}
              </dd>
            </div>
          </dl>
          {a.byRooms.length > 1 && (
            <ul className="ea-rooms">
              {a.byRooms.map((r) => (
                <li key={r.rooms}>
                  <span>{r.rooms}</span>
                  <i>{r.count} ilan</i>
                  <b>{fmtTL(r.avg)}</b>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
      <small className="ea-note">Hesaplama sitede yayında olan ilanlara göre yapılır; kesin değerleme için uzman ekspertiz gerekir.</small>
    </div>
  );
}

function Contact() {
  const tel = CONTACT.phone.replace(/[^\d+]/g, "");
  const wa = CONTACT.whatsapp.replace(/\D/g, "");
  return (
    <div className="ea-bubble wide">
      <p>Ekibimizle hemen görüşebilir ya da yerinde görme randevusu alabilirsiniz:</p>
      <div className="ea-contact">
        <a href={`tel:${tel}`}>
          <Icon name="phone" size={18} />
          <span className="ea-ct">
            <b>Hemen Ara</b>
            <small>{CONTACT.phone}</small>
          </span>
        </a>
        <a href={`https://wa.me/${wa}?text=${encodeURIComponent("Merhaba, Fikirtepe Evleri üzerinden randevu almak istiyorum.")}`} target="_blank" rel="noreferrer">
          <Icon name="chat" size={18} />
          <span className="ea-ct">
            <b>WhatsApp</b>
            <small>{CONTACT.whatsapp}</small>
          </span>
        </a>
        <a href="/iletisim">
          <Icon name="calendarCheck" size={18} />
          <span className="ea-ct">
            <b>Randevu Formu</b>
            <small>{CONTACT.phoneHours}</small>
          </span>
        </a>
      </div>
    </div>
  );
}

function answer(text: string): Msg[] {
  const it = detectIntent(text);
  const id = () => seq++;
  switch (it.type) {
    case "selam":
      return [{ id: id(), from: "bot", text: "Merhaba! 😊 Nasıl bir ev arıyorsunuz? Bölge, oda sayısı ve bütçenizi yazarsanız hemen uygun ilanları getiririm." }];
    case "tesekkur":
      return [{ id: id(), from: "bot", text: "Rica ederim! Başka bir konuda yardımcı olabileceğim bir şey olursa buradayım. 🏡" }];
    case "kredi":
      return [
        { id: id(), from: "bot", text: "Konut kredinizi birlikte hesaplayalım. Ev fiyatını, peşinatı ve vadeyi değiştirdikçe taksit anında güncellenir:" },
        { id: id(), from: "bot", kind: "loan", price: it.price },
      ];
    case "iletisim":
      return [{ id: id(), from: "bot", kind: "contact" }];
    case "analiz":
      return [{ id: id(), from: "bot", kind: "analysis", c: it.c, data: analyse(it.c) }];
    case "yatirim": {
      const data = analyse({ ...it.c, kind: undefined });
      const sale = data.find((d) => d.label === "Satılık");
      const rent = data.find((d) => d.label === "Kiralık");
      const msgs: Msg[] = [];
      if (sale && rent) {
        const years = sale.avg / (rent.avg * 12);
        msgs.push({
          id: id(),
          from: "bot",
          text: `Yayındaki ilanlara göre ortalama satış fiyatı ${fmtTL(sale.avg)}, ortalama kira ${fmtTL(rent.avg)}. Bu da kabaca ${years.toLocaleString("tr-TR", { maximumFractionDigits: 1 })} yıllık amortisman süresi demek. Fikirtepe kentsel dönüşümle yenilenen bir bölge olduğu için yeni etaplar yatırımcıların ilgisini çekiyor.`,
        });
      } else msgs.push({ id: id(), from: "bot", text: "Yatırım için hem satılık hem kiralık ilan verisi gerekiyor; şu an karşılaştırma yapacak kadar ilan yok." });
      msgs.push({ id: id(), from: "bot", kind: "analysis", c: it.c, data });
      return msgs;
    }
    case "ara": {
      const c = it.c;
      if (!Object.keys(c).length)
        return [
          {
            id: id(),
            from: "bot",
            text: "Tabii! Bana ne aradığınızı yazın, örneğin: “Fikirtepe'de 2+1 kiralık daire, 40 bin TL altı” ya da “Kadıköy satılık 3+1 site içi”.",
          },
        ];
      const r = search(c);
      return [{ id: id(), from: "bot", kind: "results", c, total: r.total, items: r.items }];
    }
    default:
      return [
        {
          id: id(),
          from: "bot",
          text: "Bunu tam anlayamadım 🤔 Ev aramak için bölge, oda sayısı ve bütçenizi yazabilir ya da aşağıdaki kısayolları kullanabilirsiniz. Bir danışmanla görüşmek isterseniz “iletişim” yazmanız yeterli.",
        },
      ];
  }
}

export default function EmlakAsistani() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const [hint, setHint] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // sohbeti oturum boyunca sakla
  useEffect(() => {
    try {
      const s = sessionStorage.getItem(KEY);
      if (s) {
        const saved = JSON.parse(s) as Msg[];
        setMsgs(saved);
        seq = Math.max(1, ...saved.map((m) => m.id + 1));
      }
    } catch {
      /* yok say */
    }
    const t = setTimeout(() => {
      try {
        if (!sessionStorage.getItem(KEY + "-hint")) setHint(true);
      } catch {
        setHint(true);
      }
    }, 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-40)));
    } catch {
      /* yok say */
    }
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("fe-asistan", onOpen);
    return () => window.removeEventListener("fe-asistan", onOpen);
  }, []);

  useEffect(() => {
    if (open) {
      setHint(false);
      try {
        sessionStorage.setItem(KEY + "-hint", "1");
      } catch {
        /* yok say */
      }
      if (window.matchMedia("(min-width: 761px)").matches) setTimeout(() => inputRef.current?.focus(), 250);
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = (q: string) => {
    const t = q.trim();
    if (!t || typing) return;
    const userMsg: Msg = { id: seq++, from: "user", text: t };
    const next = [...msgs, userMsg];
    setMsgs(next);
    setText("");
    setTyping(true);
    const local = () =>
      setTimeout(
        () => {
          setMsgs((m) => [...m, ...answer(t)]);
          setTyping(false);
        },
        550 + Math.min(900, t.length * 12),
      );
    const intent = detectIntent(t).type;
    // kredi hesaplayıcı ve iletişim kartı etkileşimli olduğu için yerinde açılır
    if (!AI || intent === "kredi" || intent === "iletisim") {
      local();
      return;
    }
    fetch("/api/asistan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: toHistory(next) }) })
      .then(async (r) => {
        const d = (await r.json().catch(() => ({}))) as { ok?: boolean; reply?: string; cards?: AiCard[]; total?: number; more?: string; message?: string };
        if (!r.ok || !d.ok || !d.reply) {
          if (r.status === 429) {
            setMsgs((m) => [...m, { id: seq++, from: "bot", text: d.message || "Çok fazla mesaj gönderildi, biraz sonra tekrar deneyin." }]);
            setTyping(false);
          } else local();
          return;
        }
        setMsgs((m) => [...m, { id: seq++, from: "bot", kind: "ai", text: d.reply!, cards: d.cards ?? [], total: d.total ?? 0, more: d.more }]);
        setTyping(false);
      })
      .catch(() => local());
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    send(text);
  };

  const started = msgs.length > 0;

  return (
    <>
      <div className={`ea-launch${open ? " hide" : ""}`}>
        {hint && (
          <div className="ea-hint" role="dialog" aria-label="Emlak Asistanı">
            <button
              className="ea-hint-x"
              aria-label="Kapat"
              onClick={() => {
                setHint(false);
                try {
                  sessionStorage.setItem(KEY + "-hint", "1");
                } catch {
                  /* yok say */
                }
              }}
            >
              ×
            </button>
            <span className="ea-hint-tag">
              <i /> EMLAK ASİSTANI <em>•</em> Çevrimiçi
            </span>
            <b className="ea-hint-t">Merhaba! 👋</b>
            <p>Size uygun evi birlikte bulalım. Nasıl yardımcı olabilirim?</p>
            <div className="ea-hint-acts">
              <button className="gold" onClick={() => setOpen(true)}>
                Sohbete Başla <Icon name="chevronThin" size={14} className="ea-hint-arrow" />
              </button>
              <a className="line" href="/satilik">
                <Icon name="search" size={16} /> İlan Ara
              </a>
            </div>
          </div>
        )}
        <button className="ea-fab" aria-label="Emlak Asistanını aç" onClick={() => setOpen(true)}>
          <RobotAvatar variant="full" />
          <i className="ea-dot" />
        </button>
      </div>

      <section className={`ea${open ? " open" : ""}${started ? " started" : ""}`} role="dialog" aria-label="Emlak Asistanı" aria-hidden={!open}>
        <header className="ea-head">
          <span className="ea-av">
            <RobotAvatar variant="head" wave={false} />
          </span>
          <div className="ea-title">
            <b>
              Emlak Asistanı <em>AI</em>
            </b>
            <small>Yapay Zeka Destekli Danışman</small>
          </div>
          <button className="ea-x" aria-label="Küçült" onClick={() => setOpen(false)}>
            <span className="ea-min" />
          </button>
          <button
            className="ea-x"
            aria-label="Sohbeti kapat ve temizle"
            onClick={() => {
              setOpen(false);
              setMsgs([]);
            }}
          >
            ×
          </button>
        </header>

        <div className="ea-body" ref={bodyRef}>
          <div className="ea-hero" aria-hidden="true">
            <img src="/asistan/hero-bg.webp" alt="" className="ea-hero-bg" />
            <RobotAvatar variant="bust" className="ea-hero-robot" />
          </div>

          <div className="ea-row bot">
            <img className="ea-ava" src="/asistan/bot-avatar.png" alt="" />
            <div className="ea-row-c">
              <div className="ea-bubble welcome">
                <p>
                  <b>Merhaba! 👋</b>
                  <br />
                  Emlak Asistanınız olarak size nasıl yardımcı olabilirim?
                </p>
              </div>
            </div>
          </div>
          {!started && (
            <div className="ea-opts">
              {OPTIONS.map((o) => (
                <button key={o.text} onClick={() => send(o.ask)}>
                  <Icon name={o.icon} size={20} />
                  {o.text}
                </button>
              ))}
            </div>
          )}

          {msgs.map((m, i) => {
            if (m.from === "user")
              return (
                <div key={m.id} className="ea-row user">
                  <div className="ea-user">{m.text}</div>
                  <img className="ea-ava" src="/asistan/user-avatar.png" alt="" />
                </div>
              );
            // art arda gelen asistan mesajlarında avatar yalnızca ilkinde
            const first = i === 0 || msgs[i - 1].from === "user";
            const body =
              "kind" in m && m.kind === "results" ? (
                <Results m={m} />
              ) : "kind" in m && m.kind === "analysis" ? (
                <AnalysisView m={m} />
              ) : "kind" in m && m.kind === "loan" ? (
                <LoanCalc price={m.price} />
              ) : "kind" in m && m.kind === "contact" ? (
                <Contact />
              ) : "kind" in m && m.kind === "ai" ? (
                <AiAnswer m={m} />
              ) : (
                <div className="ea-bubble">
                  <p>{(m as { text: string }).text}</p>
                </div>
              );
            return (
              <div key={m.id} className="ea-row bot">
                {first ? <img className="ea-ava" src="/asistan/bot-avatar.png" alt="" /> : <span className="ea-ava" />}
                <div className="ea-row-c">{body}</div>
              </div>
            );
          })}
          {typing && (
            <div className="ea-row bot">
              <img className="ea-ava" src="/asistan/bot-avatar.png" alt="" />
              <div className="ea-row-c">
                <div className="ea-bubble ea-typing" aria-label="Yazıyor">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          )}
        </div>

        <form className="ea-input" onSubmit={submit}>
          <input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Örneğin; Kadıköy'de 2+1 satılık daire arıyorum..."
            aria-label="Mesajınız"
            maxLength={300}
          />
          <button type="submit" aria-label="Gönder" disabled={!text.trim()}>
            <Icon name="send" size={20} />
          </button>
        </form>
      </section>
    </>
  );
}

