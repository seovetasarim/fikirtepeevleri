import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "Hakkımızda | Fikirtepe Evleri",
  alternates: { canonical: "/hakkimizda" },
  description: "Fikirtepe Evleri; Fikirtepe ve İstanbul genelinde satılık ve kiralık gayrimenkulleri alıcı ve satıcılarla buluşturan güvenilir emlak platformudur.",
};

export default function HakkimizdaPage() {
  return <About />;
}
