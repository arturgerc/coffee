import { SectionHeading } from "./SectionHeading";

const features = [
  "Specialty roasted coffee",
  "Minimal everyday apparel",
  "Designed for creators",
];

export function LifestyleSection() {
  return (
    <section
      id="story"
      className="section-shell relative bg-[#120c09]"
    >
      <span id="apparel" className="absolute -top-24" aria-hidden="true" />
      <div className="absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(90deg,rgba(142,165,140,0.12),transparent)]" />
      <div className="section-container relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="brand-card relative h-[440px] overflow-hidden bg-[#1e120d]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_18%,rgba(216,181,106,0.28),transparent_26rem),linear-gradient(145deg,rgba(246,236,217,0.1),transparent)]" />
          <div className="brand-card absolute left-8 top-8 h-56 w-44 bg-[#f6ecd9]">
            <div className="mx-auto mt-8 h-32 w-24 rounded-b-lg rounded-t-[2.5rem] bg-[#d8c6a5]" />
            <div className="absolute -right-7 top-20 h-16 w-12 rounded-full border-[11px] border-[#f6ecd9]" />
          </div>
          <div className="brand-card absolute bottom-8 left-10 h-40 w-72 bg-[#0d0907] p-4">
            <div className="h-3 w-24 rounded-full bg-[#f6ecd9]/70" />
            <div className="mt-6 grid grid-cols-4 gap-3">
              <span className="h-20 rounded bg-[#d8b56a]/25" />
              <span className="h-20 rounded bg-[#8ea58c]/25" />
              <span className="h-20 rounded bg-[#f6ecd9]/10" />
              <span className="h-20 rounded bg-[#b76e4f]/25" />
            </div>
          </div>
          <div className="brand-card absolute right-8 top-12 h-72 w-48 rotate-3 bg-[linear-gradient(145deg,#ede0c9,#d8c6a5)] p-5 text-[#160d09]">
            <div className="h-28 rounded-md bg-[#8ea58c]" />
            <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-[#6a4c38]">
              Uniform
            </p>
            <p className="mt-2 text-3xl font-black leading-none">
              Cream hoodie
            </p>
          </div>
          <div className="absolute right-16 bottom-10 rounded-full border border-[#d8b56a]/50 px-5 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#d8b56a]">
            06:40 / studio
          </div>
        </div>

        <div>
          <SectionHeading
            label="CREATOR LIFESTYLE"
            title="Built for slow mornings and fast ideas."
            description="Brew Society lives where good coffee becomes a working ritual. Small-batch lots meet stripped-back apparel and objects that look natural on a desk, in a bag, or under a jacket on the way out."
            tone="dark"
          />
          <div className="mt-9 grid gap-4">
            {features.map((feature, index) => (
              <div
                key={feature}
                className="brand-card flex items-center gap-4 bg-[#f6ecd9]/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#d8b56a]/40 hover:bg-[#f6ecd9]/10"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#d8b56a] text-sm font-black text-[#120c09]">
                  {index + 1}
                </span>
                <p className="text-lg font-black text-[#f6ecd9]">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
