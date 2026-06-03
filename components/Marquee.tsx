const words = [
  "FOCUS",
  "ROASTED DAILY",
  "MINIMAL STYLE",
  "DEEP WORK",
  "BETTER MORNINGS",
];

export function Marquee() {
  const repeated = [...words, ...words, ...words, ...words];

  return (
    <section className="overflow-hidden border-y border-[#f6ecd9]/10 bg-[#120c09] py-6">
      <div className="marquee-track flex w-max items-center gap-8">
        {repeated.map((word, index) => (
          <div
            key={`${word}-${index}`}
            className="flex items-center gap-8 text-2xl font-black uppercase tracking-[0.16em] text-[#f6ecd9] sm:text-4xl"
          >
            <span>{word}</span>
            <span className="text-[#d8b56a]">/</span>
          </div>
        ))}
      </div>
    </section>
  );
}
