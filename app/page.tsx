import { CoffeeRitualSection } from "@/components/CoffeeRitualSection";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LifestyleSection } from "@/components/LifestyleSection";
import { Marquee } from "@/components/Marquee";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#120c09] text-[#f6ecd9]">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProducts />
        <LifestyleSection />
        <CoffeeRitualSection />
        <Marquee />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
