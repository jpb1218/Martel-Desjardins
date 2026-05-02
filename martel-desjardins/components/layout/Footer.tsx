"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { contactInfo, externalLinks, firmNameShort } from "@/lib/content";

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <h3 className="font-serif text-3xl">{firmNameShort}</h3>
          <p className="mt-3 text-sm text-[var(--color-text-muted)]">Cabinet de CPA à Montréal.</p>
          <div className="mt-6 flex gap-4">
            <Link href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="rounded-[4px] border border-[var(--color-border)] p-2 text-[var(--color-text-muted)] hover:text-[var(--color-accent)]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M6.94 8.84h3.15v10.14H6.94V8.84Zm1.58-5.05a1.83 1.83 0 1 1 0 3.66 1.83 1.83 0 0 1 0-3.66Zm3.55 5.05h3.01v1.38h.04c.42-.8 1.45-1.64 2.98-1.64 3.19 0 3.78 2.1 3.78 4.83v5.57h-3.14v-4.94c0-1.18-.02-2.7-1.65-2.7-1.65 0-1.9 1.29-1.9 2.62v5.02h-3.12V8.84Z" />
              </svg>
            </Link>
            <Link href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="rounded-[4px] border border-[var(--color-border)] p-2 text-[var(--color-text-muted)] hover:text-[var(--color-accent)]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.4-3.1h-3.1v-2c0-.9.2-1.5 1.5-1.5h1.7V4.6c-.8-.1-1.6-.2-2.4-.2-2.4 0-4 1.5-4 4.2v2.3H8v3.1h2.3v8h3.2Z" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="mb-3 uppercase tracking-[0.12em] text-[var(--color-text-muted)]">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="hover:text-[var(--color-accent)]">Services</Link>
              </li>
              <li>
                <Link href="/equipe" className="hover:text-[var(--color-accent)]">Notre équipe</Link>
              </li>
              <li>
                <Link href="/carrieres" className="hover:text-[var(--color-accent)]">Carrières</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 uppercase tracking-[0.12em] text-[var(--color-text-muted)]">Pages</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/a-propos" className="hover:text-[var(--color-accent)]">À propos</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--color-accent)]">Contact</Link>
              </li>
              <li>
                <Link href={externalLinks.privacyPolicy} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent)]">
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-sm">
          <h4 className="mb-3 uppercase tracking-[0.12em] text-[var(--color-text-muted)]">Coordonnees</h4>
          <p>{contactInfo.addressLine1}</p>
          <p>{contactInfo.addressLine2}</p>
          <p className="mt-2">{contactInfo.phone}</p>
          <form onSubmit={onSubmit} className="mt-6 flex gap-2">
            <input type="email" required placeholder="Votre courriel" className="w-full rounded-[4px] border border-[var(--color-border)] bg-transparent px-3 py-2 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]" />
            <button type="submit" className="rounded-[4px] bg-[var(--color-cta)] px-4 py-2 font-semibold text-[var(--color-text-dark)]">
              S&apos;inscrire
            </button>
          </form>
          {subscribed && <p className="mt-2 text-xs text-emerald-300">Merci pour votre inscription.</p>}
        </div>
      </div>
      <div className="border-t border-[var(--color-border)] py-5 text-center text-xs text-[var(--color-text-muted)]">
        <p>
          © 2024 Martel Desjardins comptables professionnels agrees inc. |{" "}
          <Link href={externalLinks.privacyPolicy} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent)]">
            Politique de confidentialité
          </Link>
        </p>
      </div>
    </footer>
  );
}
