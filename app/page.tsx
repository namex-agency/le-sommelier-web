import Hero from "@/components/Hero";
import SmartIntro from "@/components/SmartIntro";
import UniverseShowcase from "@/components/UniverseShowcase";
import ArtDeVivre from "@/components/ArtDeVivre";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <SmartIntro />
      <UniverseShowcase />
      <ArtDeVivre />
      <Newsletter />
    </>
  );
}