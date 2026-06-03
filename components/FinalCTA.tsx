import { Button } from "./Button";
import { SectionLabel } from "./SectionLabel";

export function FinalCTA() {
  return (
    <section className="section-shell relative overflow-hidden bg-[#120c09] text-[#f6ecd9]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_30%,rgba(216,181,106,0.18),transparent_30rem),radial-gradient(circle_at_82%_70%,rgba(183,110,79,0.14),transparent_28rem)]" />
      <div className="section-container relative">
        <div className="brand-card mx-auto max-w-5xl overflow-hidden bg-[#1a0f0b]/80 p-8 text-center backdrop-blur sm:p-12">
          <SectionLabel>BREW SOCIETY SHOP</SectionLabel>
          <h2 className="mx-auto max-w-3xl text-4xl font-black leading-[0.98] tracking-normal sm:text-6xl">
            Start your morning like you mean it.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#d8c6a5]/75 sm:text-lg">
            Choose the coffee, cup, and layer that make the first hour feel
            deliberate.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/shop" className="h-[52px] px-7">
              Shop coffee
            </Button>
            <Button href="/shop" variant="ghost" className="h-[52px] px-7">
              Visit shop
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
