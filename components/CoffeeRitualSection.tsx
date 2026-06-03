import { SectionHeading } from "./SectionHeading";

const ritualSteps = [
  {
    title: "Grind with intent",
    description:
      "Built around fresh dosing, clear aromatics, and a measured start to the day.",
  },
  {
    title: "Brew without noise",
    description:
      "Clean recipes, warm materials, and gear that keeps the counter calm.",
  },
  {
    title: "Carry the focus",
    description:
      "Cups, layers, and accessories that move from kitchen to desk to street.",
  },
];

export function CoffeeRitualSection() {
  return (
    <section className="section-shell bg-[#eee0c7] text-[#160d09]">
      <div className="section-container grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <SectionHeading
            label="SMALL BATCH COFFEE"
            title="A coffee ritual that earns its space."
            description="Every Brew Society drop is designed around a simple promise: better beans, quieter tools, and a morning rhythm that feels intentional without turning precious."
            tone="light"
          />
          <div className="mt-10 grid gap-4">
            {ritualSteps.map((step, index) => (
              <article
                key={step.title}
                className="brand-card grid gap-3 border-[#160d09]/10 bg-[#f6ecd9]/60 p-5 transition duration-300 hover:-translate-y-1 hover:bg-[#f6ecd9]"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-[#160d09] text-xs font-black text-[#f6ecd9]">
                    0{index + 1}
                  </span>
                  <h3 className="text-xl font-black">{step.title}</h3>
                </div>
                <p className="text-sm leading-7 text-[#51392e]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="brand-card relative min-h-[480px] overflow-hidden bg-[#160d09] p-6 text-[#f6ecd9]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_26%_20%,rgba(216,181,106,0.28),transparent_25rem),radial-gradient(circle_at_78%_76%,rgba(142,165,140,0.22),transparent_24rem)]" />
          <div className="relative grid h-full min-h-[430px] grid-rows-[1fr_auto]">
            <div className="relative">
              <div className="brand-card absolute left-4 top-4 h-44 w-36 bg-[#f6ecd9] p-4 text-[#160d09]">
                <div className="h-20 rounded-md bg-[linear-gradient(145deg,#2a1710,#d8b56a)]" />
                <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-[#6d4c36]">
                  Roast note
                </p>
                <p className="mt-1 text-2xl font-black leading-none">
                  Cocoa / citrus
                </p>
              </div>

              <div className="brand-card absolute right-4 top-12 h-64 w-44 rotate-3 bg-[#d8c6a5] p-5 text-[#160d09]">
                <div className="mx-auto mt-4 h-28 w-28 rounded-b-lg rounded-t-[2.5rem] bg-[#f6ecd9]" />
                <div className="mx-auto mt-4 h-3 w-20 rounded-full bg-[#5b3829]" />
                <p className="mt-8 text-xs font-black uppercase tracking-[0.18em] text-[#6d4c36]">
                  Daily cup
                </p>
              </div>

              <div className="brand-card absolute bottom-4 left-1/2 h-44 w-[82%] -translate-x-1/2 bg-[#0f0907] p-4">
                <div className="grid h-full grid-cols-3 gap-3">
                  <span className="rounded bg-[#d8b56a]/25" />
                  <span className="rounded bg-[#8ea58c]/25" />
                  <span className="rounded bg-[#f6ecd9]/15" />
                </div>
              </div>
            </div>

            <div className="relative mt-8 flex flex-wrap gap-3 border-t border-[#f6ecd9]/10 pt-5">
              {["6:30 brew", "single origin", "quiet counter"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#f6ecd9]/10 bg-[#f6ecd9]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-[#d8b56a]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
