import { cn } from "@/lib/cn";
import { SectionLabel } from "./SectionLabel";

type SectionHeadingProps = {
  eyebrow?: string;
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  label,
  title,
  description,
  align = "left",
  tone = "dark",
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isLight = tone === "light";
  const displayLabel = label ?? eyebrow;

  return (
    <div
      className={cn("max-w-[760px] animate-fade-up", isCentered && "mx-auto text-center")}
    >
      {displayLabel ? (
        <SectionLabel tone={isLight ? "light" : "dark"}>
          {displayLabel}
        </SectionLabel>
      ) : null}
      <h2
        className={cn(
          "text-3xl font-black leading-[0.98] tracking-normal sm:text-5xl lg:text-6xl",
          isLight ? "text-[#160d09]" : "text-[#f6ecd9]",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-8 sm:text-lg",
            isLight ? "text-[#51392e]" : "text-[#d8c6a5]/75",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
