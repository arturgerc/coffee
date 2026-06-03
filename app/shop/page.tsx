import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SectionHeading } from "@/components/SectionHeading";
import { ShopGrid } from "@/components/ShopGrid";

export const metadata: Metadata = {
  title: "Shop | Brew Society",
  description:
    "Shop specialty coffee, minimal apparel, and polished coffee accessories from Brew Society.",
};

export default function ShopPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#120c09] text-[#f6ecd9]">
      <Navbar />
      <main>
        <section className="section-shell relative pb-14 pt-12">
          <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_30%_10%,rgba(216,181,106,0.2),transparent_34rem)]" />
          <div className="section-container relative">
            <Button
              href="/"
              variant="ghost"
              className="mb-8 h-11 px-5"
            >
              Back to home
            </Button>
            <SectionHeading
              label="BREW SOCIETY SHOP"
              title="Coffee, goods, and everyday ritual pieces."
              description="A focused collection of roasted coffee, quiet apparel, and objects made for desks, studios, commutes, and slow resets."
              tone="dark"
            />
          </div>
        </section>
        <ShopGrid />
      </main>
      <Footer />
    </div>
  );
}
