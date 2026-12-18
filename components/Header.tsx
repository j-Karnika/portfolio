"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, socials } from "@/lib/data";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-ink/10 bg-paper/92 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <div className="site-shell flex h-[4.5rem] items-center justify-between">
        <a href="#top" className="group flex items-center gap-3" aria-label="Jayanth Kumar Karnika home">
          <span className="grid h-9 w-9 place-items-center border border-ink bg-ink font-display text-sm font-semibold text-paper transition-colors group-hover:bg-copper group-hover:border-copper">
            JK
          </span>
          <span className="hidden font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink/70 sm:block">
            Backend / Full-stack
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="link-line font-mono text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink/72 transition-colors hover:text-ink">
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${socials.email}`}
            className="border border-ink px-4 py-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.15em] transition-colors hover:bg-ink hover:text-paper"
          >
            Email
          </a>
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center border border-ink/20 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 border-t border-ink/10 bg-paper md:hidden">
          <nav className="site-shell flex h-full flex-col justify-between py-10" aria-label="Mobile navigation">
            <div className="space-y-2">
              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline justify-between border-b border-ink/10 py-5 font-display text-4xl tracking-editorial"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-ink/45">0{index + 1}</span>
                </a>
              ))}
            </div>
            <div className="space-y-3 pb-8 font-mono text-xs uppercase tracking-[0.15em] text-ink/62">
              <p>Hyderabad, India</p>
              <a href={`mailto:${socials.email}`} className="block text-copper">
                {socials.email}
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
