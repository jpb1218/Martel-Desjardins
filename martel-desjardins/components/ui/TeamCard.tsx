"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type TeamCardProps = {
  name: string;
  title: string;
  photo: string;
};

export function TeamCard({ name, title, photo }: TeamCardProps) {
  return (
    <motion.article whileHover={{ y: -6 }} className="group overflow-hidden rounded-[4px] border border-transparent bg-white transition-colors hover:border-[var(--color-accent)]">
      <div className="relative aspect-[4/5] overflow-hidden">
        <motion.div whileHover={{ y: -8 }} className="h-full">
          <Image src={photo} alt={name} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw" />
        </motion.div>
      </div>
      <div className="bg-[var(--color-bg-light)] p-4">
        <h3 className="font-semibold text-[var(--color-text-dark)]">{name}</h3>
        <p className="text-sm text-slate-600">{title}</p>
      </div>
      <div className="h-1 w-full bg-[var(--color-accent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.article>
  );
}
