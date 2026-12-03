import Icon from "./Icon";

type Status = import("@/lib/ilanModel").IlanStatus | undefined;

const TEXT = { satildi: "SATILDI", kiralandi: "KİRALANDI" } as const;

/** İlan satıldığında / kiralandığında fotoğrafa yapışan etiket (ilan kaldırılmaz) */
export default function StatusRibbon({ status, variant = "card" }: { status: Status; variant?: "card" | "detail" }) {
  if (status !== "satildi" && status !== "kiralandi") return null;
  const t = TEXT[status];
  if (variant === "card")
    return (
      <span className={`st-card ${status}`} aria-label={t === "SATILDI" ? "Satıldı" : "Kiralandı"}>
        <span className="st-veil" aria-hidden="true" />
        <span className="st-sash" aria-hidden="true">
          <b>{t}</b>
        </span>
      </span>
    );
  return (
    <div className={`st-detail ${status}`} role="note" aria-label={status === "satildi" ? "Bu ilan satıldı" : "Bu ilan kiralandı"}>
      <span className="st-pill-tl">
        <span className="st-ok"><Icon name="check" size={14} /></span> {status === "satildi" ? "Doğrulanmış İlan" : "Tamamlanan İlan"}
      </span>
      <span className="st-sash big" aria-hidden="true">
        <b>{t}</b>
      </span>
      <div className="st-center">
        <img src={status === "satildi" ? "/etiket/satildi.webp" : "/etiket/kiralandi.webp"} alt="" className="st-emblem" />
        <span className={`st-band ${status === "kiralandi" ? "ribbon" : "pill"}`}>
          <b>{t}</b>
        </span>
        <p className="st-sub">
          <i aria-hidden="true" />
          {status === "satildi" ? "Bu gayrimenkulün satışı tamamlanmıştır." : "Bu gayrimenkul kiralanmıştır."}
          <i aria-hidden="true" />
        </p>
        {status === "kiralandi" && <Icon name="handshake" size={34} className="gold-icon st-hand" />}
      </div>
    </div>
  );
}
