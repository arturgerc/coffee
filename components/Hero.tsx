import { Button } from "./Button";
import { SectionLabel } from "./SectionLabel";

export function Hero() {
  return (
    <section className="section-shell relative pt-10 sm:pt-14">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-12 h-72 w-72 -translate-x-1/2 rounded-full bg-[#d8b56a]/10 blur-3xl" />
        <div className="absolute right-0 top-28 h-96 w-96 rounded-full bg-[#8ea58c]/10 blur-3xl" />
      </div>

      <div className="section-container relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="animate-fade-up">
          <SectionLabel>SMALL BATCH COFFEE</SectionLabel>
          <h1 className="max-w-5xl text-5xl font-black leading-[0.9] tracking-normal text-[#f6ecd9] sm:text-6xl lg:text-7xl 2xl:text-8xl">
            Coffee for people who build, create, and move.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#d8c6a5]/80 sm:text-xl">
            Premium roasted coffee, clean design, and everyday focus pieces for
            the morning desk, the late studio, and the road between.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              href="/shop"
              className="h-[52px] px-7"
            >
              Shop coffee
            </Button>
            <Button
              href="#story"
              variant="ghost"
              className="h-[52px] px-7"
            >
              Explore the story
            </Button>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {[
              ["14", "micro lots"],
              ["48h", "roast window"],
              ["0", "loud logos"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="brand-card bg-[#f6ecd9]/5 p-4"
              >
                <p className="text-2xl font-black text-[#f6ecd9]">{value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#d8c6a5]/70">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  const beans = [
    "left-[8%] top-[15%]",
    "right-[8%] top-[9%]",
    "left-[5%] bottom-[28%]",
    "right-[15%] bottom-[12%]",
    "left-[45%] top-[2%]",
  ];

  return (
    <div className="relative mx-auto h-[430px] w-full max-w-[580px] animate-fade-up sm:h-[520px] lg:ml-auto">
      <div className="brand-card absolute inset-6 rotate-[-2deg] bg-[linear-gradient(145deg,rgba(246,236,217,0.12),rgba(216,181,106,0.06),rgba(142,165,140,0.08))]" />
      <div className="brand-card absolute left-[7%] top-[13%] h-[72%] w-[86%] bg-[#1d100c]/90 backdrop-blur-xl" />

      <div className="brand-card animate-float-soft absolute left-[9%] top-[9%] z-20 w-44 bg-[#f6ecd9] p-4 text-[#120c09] sm:w-52">
        <div className="mb-5 h-28 rounded-md bg-[radial-gradient(circle_at_30%_20%,#d8b56a,transparent_34%),linear-gradient(145deg,#2a1710,#140b08)]" />
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#8b644e]">
          Drop 04
        </p>
        <p className="mt-1 text-xl font-black">Midnight Espresso</p>
        <p className="mt-2 text-sm font-semibold text-[#5b3829]">$22</p>
      </div>

      <div className="brand-card absolute bottom-[11%] left-[23%] z-10 h-44 w-[68%] bg-[#0f0a08] p-3">
        <div className="h-full rounded-md bg-[linear-gradient(135deg,#1c120f,#443225_48%,#d8b56a_49%,#7f5f33_51%,#15100d)] p-4">
          <div className="h-2 w-20 rounded-full bg-[#f6ecd9]/70" />
          <div className="mt-5 grid grid-cols-3 gap-2">
            <span className="h-16 rounded bg-[#f6ecd9]/10" />
            <span className="h-16 rounded bg-[#d8b56a]/20" />
            <span className="h-16 rounded bg-[#8ea58c]/20" />
          </div>
        </div>
      </div>

      <div className="animate-float-deep absolute right-[7%] top-[18%] z-30 flex h-36 w-32 items-end justify-center rounded-b-lg rounded-t-[2rem] border border-[#f6ecd9]/20 bg-[#f4ead8] shadow-[0_28px_70px_rgba(0,0,0,0.32)]">
        <div className="mb-5 h-20 w-20 rounded-b-lg rounded-t-[1.5rem] bg-[linear-gradient(160deg,#1c110d,#563322)] shadow-inner" />
        <div className="absolute -right-6 top-14 h-14 w-10 rounded-full border-[10px] border-[#f4ead8]" />
      </div>

      <div className="brand-card absolute bottom-[8%] right-[4%] z-20 h-48 w-36 bg-[linear-gradient(150deg,#f6ecd9,#d8c6a5)] p-4 text-[#120c09]">
        <div className="h-24 rounded-md bg-[linear-gradient(145deg,#8ea58c,#233022)]" />
        <p className="mt-4 text-xs font-black uppercase tracking-[0.18em] text-[#6d4c36]">
          Lifestyle
        </p>
        <p className="mt-1 text-lg font-black leading-none">Studio kit</p>
      </div>

      {beans.map((position, index) => (
        <span
          key={position}
          className={[
            "absolute z-40 h-5 w-3 rounded-full bg-[#7b4b31] shadow-[inset_2px_0_0_rgba(246,236,217,0.25),0_10px_24px_rgba(0,0,0,0.25)]",
            position,
            index % 2 === 0 ? "animate-float-soft" : "animate-float-deep",
          ].join(" ")}
        />
      ))}
    </div>
  );
}
