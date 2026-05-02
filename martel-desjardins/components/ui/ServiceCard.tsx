"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

type ServiceCardProps = {
  icon: ReactNode;
  title: string;
  items: string[];
  href: string;
  cta: string;
};

export function ServiceCard({ icon, title, items, href, cta }: ServiceCardProps) {
  return (
    <motion.article
      whileHover={{ scale: 1.02 }}
      className="flex h-full flex-col rounded-[4px] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8 transition-colors hover:border-[var(--color-accent)]"
    >
      <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-[rgba(200,169,110,0.1)] text-[var(--color-accent)]">
        {icon}
      </div>
      <h3 className="mb-4 text-[22px] font-semibold text-[var(--color-text-primary)]">{title}</h3>
      <ul className="mb-8 flex-1 space-y-2 text-sm text-[var(--color-text-muted)]">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <Link href={href} className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)]">
        {cta}
      </Link>
    </motion.article>
  );
}
