import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Plans from "@/components/Plans";
import Press from "@/components/Press";
import SearchLinks from "@/components/SearchLinks";
import Faq from "@/components/Faq";

export default function Home() {
  return (
    <main>
      <Hero />
      <Plans />
      <Location />
      <SearchLinks />
      <Press />
      <Faq />
    </main>
  );
}
