"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/content";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-40 w-full border-b border-[var(--color-border)] transition-all ${
        isScrolled ? "bg-[rgba(10,10,15,0.95)] backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between px-6">
        <Link href="/" className="font-serif text-2xl text-[var(--color-text-primary)]">
          Martel Desjardins CPA
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b-2 pb-1 text-sm uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? "border-[var(--color-accent)] text-[var(--color-accent)]"
                    : "border-transparent text-[var(--color-text-primary)] hover:text-[var(--color-accent)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden md:block">
          <Link
            href="/contact"
            className="rounded-[4px] bg-[var(--color-cta)] px-5 py-3 text-sm font-semibold text-[var(--color-text-dark)]"
          >
            Prendre rendez-vous
          </Link>
        </div>
        <button type="button" onClick={() => setMenuOpen(true)} className="rounded-[4px] border border-[var(--color-border)] p-2 text-[var(--color-text-primary)] md:hidden">
          <Menu className="h-5 w-5" />
        </button>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
