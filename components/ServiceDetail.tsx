"use client";

import { findService } from "@/data/services";
import { GenericLayout, LAYOUT_OF } from "./ServiceLayouts";

/** Her hizmetin kendi tasarımı; özel tasarımı olmayanlar ortak şablonu kullanır */
export default function ServiceDetail({ slug }: { slug: string }) {
  const s = findService(slug)!;
  const Layout = LAYOUT_OF[slug] ?? GenericLayout;
  return <Layout s={s} />;
}
