"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-[var(--color-cta)] text-[var(--color-text-dark)] hover:bg-[#d6b980]"
      : "bg-transparent border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-accent)]";

  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
      <Link
        href={href}
        className={`inline-flex items-center justify-center rounded-[4px] px-6 py-3 text-sm font-semibold transition-colors ${styles} ${className}`}
      >
        {children}
      </Link>
    </motion.div>
  );
}
