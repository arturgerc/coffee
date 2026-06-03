import Link from "next/link";
import { Button } from "./Button";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Coffee", href: "/#coffee" },
  { label: "Apparel", href: "/#apparel" },
  { label: "Story", href: "/#story" },
  { label: "Shop", href: "/shop" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#f6ecd9]/10 bg-[#120c09]/90 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Brew Society home"
        >
          <span className="grid size-10 place-items-center rounded-lg border border-[#d8b56a]/40 bg-[#d8b56a]/10 text-sm font-black text-[#f6ecd9] shadow-[0_0_40px_rgba(216,181,106,0.12)] transition duration-300 group-hover:border-[#d8b56a]">
            BS
          </span>
          <span className="hidden text-lg font-black uppercase tracking-[0.18em] text-[#f6ecd9] sm:inline">
            Brew Society
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <NavLinks />
        </div>

        <Button
          href="/shop"
          className="h-11 px-5"
        >
          Shop now
        </Button>
      </nav>
      <nav
        aria-label="Mobile navigation"
        className="border-t border-[#f6ecd9]/10 px-5 py-3 md:hidden"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-5 overflow-x-auto">
          <NavLinks />
        </div>
      </nav>
    </header>
  );
}

function NavLinks() {
  return navLinks.map((link) => (
    <Link
      key={link.label}
      href={link.href}
      className="shrink-0 text-sm font-semibold text-[#d8c6a5]/75 transition duration-300 hover:text-[#f6ecd9]"
    >
      {link.label}
    </Link>
  ));
}
