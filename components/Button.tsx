import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  ariaLabel?: string;
  ariaPressed?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border-[#f6ecd9] bg-[#f6ecd9] text-[#120c09] shadow-[0_18px_42px_rgba(216,181,106,0.18)] hover:border-[#d8b56a] hover:bg-[#d8b56a]",
  secondary:
    "border-[#160d09] bg-[#160d09] text-[#f6ecd9] shadow-[0_18px_42px_rgba(22,13,9,0.18)] hover:border-[#5b3829] hover:bg-[#5b3829]",
  ghost:
    "border-[#f6ecd9]/20 bg-transparent text-[#f6ecd9] hover:border-[#d8b56a]/60 hover:bg-[#f6ecd9]/10",
};

export function Button({
  children,
  variant = "primary",
  href,
  className,
  type = "button",
  onClick,
  ariaLabel,
  ariaPressed,
}: ButtonProps) {
  const classes = cn(
    "button-shine relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full border px-6 text-sm font-black transition duration-300 hover:-translate-y-1",
    variantClasses[variant],
    className,
  );
  const content = <span className="relative z-10">{children}</span>;

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
    >
      {content}
    </button>
  );
}
