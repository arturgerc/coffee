import Link from "next/link";
import { Button } from "./Button";

const footerLinks = ["Coffee", "Apparel", "Story", "Shop"];
const socials = ["Instagram", "TikTok", "Threads"];

export function Footer() {
  return (
    <footer className="section-shell bg-[#0d0806] py-14 text-[#f6ecd9]">
      <div className="section-container grid gap-10 lg:grid-cols-[1fr_0.75fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg border border-[#d8b56a]/40 bg-[#d8b56a]/10 text-sm font-black">
              BS
            </span>
            <span className="text-lg font-black uppercase tracking-[0.18em]">
              Brew Society
            </span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#d8c6a5]/70">
            Specialty coffee, refined goods, and daily ritual pieces for people
            who like their mornings intentional.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#d8b56a]">
              Explore
            </p>
            <div className="mt-4 grid gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link}
                  href={link === "Shop" ? "/shop" : `/#${link.toLowerCase()}`}
                  className="text-sm font-semibold text-[#d8c6a5]/70 transition duration-300 hover:text-[#f6ecd9]"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#d8b56a]">
              Social
            </p>
            <div className="mt-4 grid gap-3">
              {socials.map((social) => (
                <span
                  key={social}
                  className="text-sm font-semibold text-[#d8c6a5]/70"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#d8b56a]">
            First pour
          </p>
          <p className="mt-4 text-sm leading-7 text-[#d8c6a5]/70">
            Join the list for roast drops, capsule goods, and limited release
            notes.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              aria-label="Email address"
              placeholder="you@example.com"
              className="h-12 min-w-0 flex-1 rounded-full border border-[#f6ecd9]/10 bg-[#f6ecd9]/10 px-5 text-sm font-semibold text-[#f6ecd9] outline-none transition placeholder:text-[#d8c6a5]/50 focus:border-[#d8b56a]/70"
            />
            <Button className="h-12 px-6" type="button">
              Join
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
