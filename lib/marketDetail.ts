import type { MarketListing } from "@/data/market";
import type { ListingDetail } from "@/lib/detail";
import { detailFor } from "@/lib/ilanDetail";

export const priceSuffix = (m: MarketListing) => (m.kind === "satilik" ? "" : m.rentType === "gunluk" ? "/ gün" : "/ ay");

export function getMarketDetail(id: number): ListingDetail | null {
  return detailFor(id);
}
