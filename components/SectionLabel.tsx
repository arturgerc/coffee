import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionLabelProps = {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

export function SectionLabel({
  children,
  tone = "dark",
  className,
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        "mb-4 text-xs font-black uppercase tracking-[0.28em]",
        tone === "light" ? "text-[#5b3829]" : "text-[#d8b56a]",
        className,
      )}
    >
      {children}
    </p>
  );
}
