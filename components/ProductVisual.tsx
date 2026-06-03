import type { CSSProperties } from "react";
import Image from "next/image";
import type { Product } from "@/data/products";
import { cn } from "@/lib/cn";

type ProductVisualProps = {
  product: Pick<Product, "accent" | "category" | "image" | "name">;
  className?: string;
};

export function ProductVisual({ product, className }: ProductVisualProps) {
  return (
    <div
      className={cn(
        "relative aspect-[1.16] overflow-hidden rounded-md border border-[#f6ecd9]/10",
        className,
      )}
      style={
        {
          "--accent": product.accent,
          background:
            "radial-gradient(circle at 22% 18%, color-mix(in srgb, var(--accent) 42%, transparent), transparent 34%), linear-gradient(145deg, #26160f, #0f0907 64%, #2c1b13)",
        } as CSSProperties
      }
    >
      <div className="absolute left-5 top-5 h-2 w-16 rounded-full bg-[#f6ecd9]/35" />
      <div className="absolute right-5 top-5 size-3 rounded-full bg-[var(--accent)]" />
      <div className="absolute inset-x-8 bottom-4 h-12 rounded-full bg-black/30 blur-xl transition duration-500 group-hover:scale-110" />
      <Image
        src={product.image}
        alt={`${product.name} product visual`}
        width={520}
        height={390}
        className="relative z-10 h-full w-full object-contain p-6 transition duration-500 group-hover:scale-105"
      />
      <div className="absolute bottom-5 left-5 rounded-full border border-[#f6ecd9]/10 bg-[#120c09]/60 px-3 py-1 text-[0.62rem] font-black uppercase tracking-[0.18em] text-[#d8b56a] backdrop-blur">
        {product.category}
      </div>
    </div>
  );
}
