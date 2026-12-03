"use client";

import { MarketListingCard } from "./ListingCard";
import type { MarketKind, MarketListing } from "@/data/market";

/** İlan ızgarası (anahtar kelime sayfaları, profil favorileri): ana sayfadaki kartın aynısı */
export default function KwGrid({ items }: { items: MarketListing[]; kind?: MarketKind }) {
  return (
    <div className="grid grid kw-cards">
      {items.map((l) => (
        <MarketListingCard key={l.id} l={l} />
      ))}
    </div>
  );
}
