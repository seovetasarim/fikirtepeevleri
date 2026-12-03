import { Fragment } from "react";
import Icon, { type IconName } from "./Icon";

const items: { icon: IconName; title: string; text: string }[] = [
  { icon: "shieldCheck", title: "Güvenli İlan", text: "İlanlar kontrol edilir" },
  { icon: "handshake", title: "Doğrulanmış Ofisler", text: "Yetkili emlak ofisleri" },
  { icon: "barChart", title: "Güncel ve Gerçekçi Fiyatlar", text: "Piyasa verileriyle uyumlu" },
  { icon: "headset", title: "7/24 Destek", text: "Her zaman yanınızda" },
];

export default function TrustBar() {
  return (
    <section className="trust" aria-label="Neden Fikirtepe Evleri">
      <div className="trust-inner">
        <span className="trust-sky" aria-hidden="true" />
        {items.map((it, i) => (
          <Fragment key={it.title}>
            {i > 0 && <span className="trust-divider" aria-hidden="true" />}
            <div className="trust-item">
              <Icon name={it.icon} size={40} className="gold-icon trust-icon" />
              <div className="trust-text">
                <strong>{it.title}</strong>
                <span>{it.text}</span>
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
