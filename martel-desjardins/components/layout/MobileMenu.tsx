"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { navLinks } from "@/lib/content";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <div className={`fixed inset-0 z-50 transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}>
      <div className={`absolute inset-0 bg-black/60 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
      <aside className={`absolute right-0 top-0 h-full w-[82%] max-w-sm bg-[var(--color-bg-secondary)] p-6 transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
        <button type="button" onClick={onClose} className="mb-8 inline-flex rounded-[4px] border border-[var(--color-border)] p-2 text-[var(--color-text-primary)]">
          <X className="h-5 w-5" />
        </button>
        <nav className="flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={onClose} className="text-lg text-[var(--color-text-primary)]">
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={onClose}
            className="mt-4 inline-flex w-fit rounded-[4px] bg-[var(--color-cta)] px-5 py-3 text-sm font-semibold text-[var(--color-text-dark)]"
          >
            Prendre rendez-vous
          </Link>
        </nav>
      </aside>
    </div>
  );
}
