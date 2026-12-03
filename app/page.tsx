import type { Metadata } from "next";
import ListingsPage from "@/components/ListingsPage";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export const revalidate = 60;

export default function Home() {
  return <ListingsPage />;
}
