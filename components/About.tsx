"use client";

import { useEffect, useState } from "react";
import Icon, { type IconName } from "./Icon";
import { COMPANY } from "@/data/company";
import { ALL_MARKET } from "@/data/market";
import { OFFICES } from "@/data/offices";
import { formatTL } from "@/data/listings";

const features: { icon: IconName; title: string; text: string }[] = [
  { icon: "shieldCheck", title: "Güvenilir Platform", text: "Doğrulanmış ilanlar ve şeffaf süreç." },
  { icon: "users", title: "Geniş Portföy", text: "Binlerce güncel satılık ve kiralık ilan." },
  { icon: "bolt", title: "Hızlı Erişim", text: "İhtiyacınıza uygun ilanlara anında ulaşın." },
  { icon: "headset", title: "Profesyonel Destek", text: "Uzman ekibimiz her zaman yanınızda." },
];

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "handshake", title: "Güven", text: "Her adımda şeffaf ve dürüst." },
  { icon: "diamond", title: "Kalite", text: "Doğru bilgi, doğru ilan." },
  { icon: "users", title: "Müşteri Odaklılık", text: "İhtiyaçlarınıza özel çözümler." },
  { icon: "leaf", title: "Sürdürülebilirlik", text: "Şehrin değerine katkı sağlamak." },
];

const statIcons: IconName[] = ["house", "users", "office", "barChart"];

export default function About() {
  const [video, setVideo] = useState(false);

  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setVideo(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [video]);

  return (
    <div className="ab-page">
      <section className="ab-hero">
        <h1>Hakkımızda</h1>
        <p>
          Fikirtepe ve İstanbul’un gayrimenkul değerini
          <br />
          artırmak için buradayız.
        </p>
        <img src="/detail/sim-swoosh.png" alt="" className="ab-swoosh" />
      </section>

      <div className="container ab-wrap">
        <nav className="ab-crumbs" aria-label="Sayfa yolu">
          <a href="/">
            <Icon name="homeFilled" size={17} className="gold-icon" />
            Ana Sayfa
          </a>
          <span aria-hidden="true">›</span>
          <span className="cur">Hakkımızda</span>
        </nav>

        {/* Biz kimiz */}
        <section className="ab-who">
          <div className="ab-who-text">
            <span className="ab-kicker">Fikirtepe Evleri</span>
            <h2>Biz Kimiz?</h2>
            <p>{COMPANY.intro}</p>
            <span className="ab-rule" aria-hidden="true" />
            <p>{COMPANY.intro2}</p>
            <span className="ab-rule" aria-hidden="true" />
          </div>
          <div className="ab-who-photo">
            <img src="/hakkimizda/biz-kimiz.jpg" alt="Fikirtepe’de modern konut projeleri" />
            <button type="button" className="ab-video" onClick={() => setVideo(true)}>
              <img src="/hakkimizda/play.png" alt="" />
              <span>
                <strong>Tanıtım Videomuzu İzleyin</strong>
                {COMPANY.videoUrl && COMPANY.videoDuration && <small>{COMPANY.videoDuration}</small>}
              </span>
            </button>
          </div>
        </section>

        <ul className="ab-features">
          {features.map((f) => (
            <li key={f.title}>
              <Icon name={f.icon} size={50} className="gold-icon" />
              <span>
                <strong>{f.title}</strong>
                <small>{f.text}</small>
              </span>
            </li>
          ))}
        </ul>

        {/* misyon / vizyon */}
        <section className="ab-mv">
          <img src="/hakkimizda/galata.jpg" alt="Galata Kulesi ve İstanbul gece manzarası" className="ab-mv-photo" />
          <div className="ab-mv-cards">
            <article className="ab-mv-card">
              <Icon name="target" size={50} className="gold-icon" />
              <div>
                <h3>Misyonumuz</h3>
                <p>Gayrimenkul arayan, satan veya kiralayan herkes için güvenilir, hızlı ve kullanıcı dostu bir platform sunarak, emlak süreçlerini kolaylaştırmak.</p>
              </div>
            </article>
            <article className="ab-mv-card">
              <Icon name="binoculars" size={50} className="gold-icon" />
              <div>
                <h3>Vizyonumuz</h3>
                <p>Fikirtepe’den başlayarak İstanbul’un en kapsamlı, en güvenilir ve en çok tercih edilen emlak platformu olmak.</p>
              </div>
            </article>
          </div>
          <img src="/hakkimizda/keys.png" alt="" className="ab-keys" />
        </section>

        {/* istatistik bandı */}
        <ul className="ab-stats">
          {[
            { value: formatTL(ALL_MARKET.filter((l) => l.status !== "satildi" && l.status !== "kiralandi").length), label: "Yayındaki İlan" },
            { value: formatTL(OFFICES.length), label: "Kayıtlı Emlak Ofisi" },
            { value: "18", label: "Emlak Konut Parseli" },
            { value: "7/24", label: "Online İlan Yönetimi" },
          ].map((s, i) => (
            <li key={s.label}>
              <Icon name={statIcons[i]} size={48} className="gold-icon" />
              <span>
                <strong>{s.value}</strong>
                <small>{s.label}</small>
              </span>
            </li>
          ))}
        </ul>

        {/* değerler */}
        <section className="ab-values">
          <div className="ab-values-head">
            <h2>Değerlerimiz</h2>
            <span className="ab-rule wide" aria-hidden="true" />
          </div>
          <ul>
            {values.map((v) => (
              <li key={v.title}>
                <Icon name={v.icon} size={44} className="gold-icon" />
                <strong>{v.title}</strong>
                <small>{v.text}</small>
              </li>
            ))}
          </ul>
        </section>

        {/* resmi firma bilgileri */}
        {COMPANY.legal.length > 0 && (
          <section className="ab-legal" aria-labelledby="ab-legal-title">
            <div className="ab-legal-head">
              <Icon name="document" size={30} className="gold-icon" />
              <h2 id="ab-legal-title">Firma Bilgileri</h2>
            </div>
            <dl>
              {COMPANY.legal.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>

      {video && (
        <div className="ab-modal" role="dialog" aria-modal="true" aria-label="Tanıtım videosu" onMouseDown={(e) => e.target === e.currentTarget && setVideo(false)}>
          <div className="ab-modal-box">
            <button type="button" className="ab-x" aria-label="Kapat" onClick={() => setVideo(false)}>
              ×
            </button>
            {COMPANY.videoUrl ? (
              <video src={COMPANY.videoUrl} controls autoPlay playsInline />
            ) : (
              <div className="ab-soon">
                <img src="/hakkimizda/play.png" alt="" />
                <strong>Tanıtım videomuz hazırlanıyor</strong>
                <p>Çok yakında burada yayında olacak.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
