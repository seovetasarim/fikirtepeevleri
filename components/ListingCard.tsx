"use client";

import { useFavorites } from "@/lib/favorites";
import StatusRibbon from "./StatusRibbon";
import { useState } from "react";
import Icon from "./Icon";
import { daysAgoText, formatTL, listingHref, type Listing } from "@/data/listings";
import { galleryFor } from "@/lib/detail";
import { marketHref, type MarketListing } from "@/data/market";
import { ILAN_DOCS } from "@/data/store";

export default function ListingCard({ item, variant = "default" }: { item: Listing; variant?: "default" | "similar" }) {
  const similar = variant === "similar";
  const { has, toggle } = useFavorites();
  const fav = has(item.id);
  return (
    <article className={`card${similar ? " card-similar" : ""}`}>
      <a href={listingHref(item)} className="card-media">
        <img src={item.image} alt={item.title} loading="lazy" />
        <StatusRibbon status={item.status} />
        {item.featured && (
          <span className="badge-featured">
            <Icon name="starFilled" size={15} />
            ÖNE ÇIKAN
          </span>
        )}
        <span className="photo-count">
          <Icon name="images" size={16} />1 / {galleryFor(item).length}
        </span>
      </a>
      <button
        type="button"
        className={`fav-btn${fav ? " on" : ""}`}
        aria-label="Favorilere ekle"
        aria-pressed={fav}
        onClick={() => toggle(item.id)}
      >
        <Icon name="heart" size={26} />
      </button>

      <div className="card-body">
        <div className="price">
          {formatTL(item.price)} TL <span>/ ay</span>
        </div>
        <h3 className="card-title">
          <a href={listingHref(item)}>{item.title}</a>
        </h3>
        <div className="meta-row">
          <Icon name="mapPin" size={13} />
          <span>{item.district}</span>
          <span className="sep">·</span>
          <Icon name="apartment" size={13} />
          <span>{item.etap}. Parsel{item.block ? ` · ${item.block} Blok` : ""}</span>
        </div>
        <div className="feature-row">
          <span><Icon name="bed" size={15} />{item.rooms}</span>
          <span><Icon name="area" size={14} />{item.area} m²</span>
          <span><Icon name="apartment" size={14} />{item.floor === 0 ? "Bahçe katı" : `${item.floor}. kat`}</span>
          <span><Icon name="calendar" size={14} />{item.age} yaş</span>
        </div>
      </div>

      <div className="card-foot">
        <span className="owner">
          <Icon name={item.ownerType === "owner" ? "user" : "store"} size={17} />
          {item.owner}
        </span>
        <span className="date">{daysAgoText(item.daysAgo)}</span>
      </div>
    </article>
  );
}

/**
 * Ana sayfadaki kartın aynısı; satılık/kiralık tüm ilanlar (MarketListing) için.
 * Ofis detay sayfası gibi karışık ilan listelerinde kullanılır.
 */
export function MarketListingCard({ l }: { l: MarketListing }) {
  const { has, toggle } = useFavorites();
  const fav = has(l.id);
  const href = marketHref(l);
  const doc = ILAN_DOCS.get(l.id);
  const parcel = doc?.parcel ?? null;
  const block = doc?.block ?? null;
  const suffix = l.kind === "kiralik" ? (l.rentType === "gunluk" ? "/ gün" : "/ ay") : "";
  const total = doc?.photoCount || 1;
  return (
    <article className="card">
      <a href={href} className="card-media">
        <img src={l.image} alt={l.title} loading="lazy" />
        <StatusRibbon status={l.status} />
        {l.badge === "Öne Çıkan" && (
          <span className="badge-featured">
            <Icon name="starFilled" size={15} />
            ÖNE ÇIKAN
          </span>
        )}
        <span className="photo-count">
          <Icon name="images" size={16} />1 / {total}
        </span>
      </a>
      <button type="button" className={`fav-btn${fav ? " on" : ""}`} aria-label="Favorilere ekle" aria-pressed={fav} onClick={() => toggle(l.id)}>
        <Icon name="heart" size={26} />
      </button>

      <div className="card-body">
        <div className="price">
          {formatTL(l.price)} TL {suffix && <span>{suffix}</span>}
        </div>
        <h3 className="card-title">
          <a href={href}>{l.title}</a>
        </h3>
        <div className="meta-row">
          <Icon name="mapPin" size={13} />
          <span>{l.district}</span>
          {parcel ? (
            <>
              <span className="sep">·</span>
              <Icon name="apartment" size={13} />
              <span>{parcel}. Parsel{block ? ` · ${block} Blok` : ""}</span>
            </>
          ) : (
            l.hood && (
              <>
                <span className="sep">·</span>
                <span>{l.hood}</span>
              </>
            )
          )}
        </div>
        <div className="feature-row">
          {l.rooms && <span><Icon name="bed" size={15} />{l.rooms}</span>}
          <span><Icon name="area" size={14} />{l.area} m²</span>
          {l.floorNo !== null && <span><Icon name="apartment" size={14} />{l.floorNo === 0 ? "Bahçe katı" : `${l.floorNo}. kat`}</span>}
          {l.age !== null && <span><Icon name="calendar" size={14} />{l.age} yaş</span>}
        </div>
      </div>

      <div className="card-foot">
        <span className="owner">
          <Icon name={l.ownerType === "owner" ? "user" : "store"} size={17} />
          {l.owner}
        </span>
        <span className="date">{daysAgoText(l.daysAgo)}</span>
      </div>
    </article>
  );
}
