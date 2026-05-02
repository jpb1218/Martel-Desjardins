"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { externalLinks, homeContent, images } from "@/lib/content";

export function AboutSection() {
  return (
    <section className="section-light section-space">
      <div className="content-grid items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label">{homeContent.aboutLabel}</p>
          <h2 className="section-title-dark">{homeContent.aboutTitle}</h2>
          <p className="mt-5 text-base leading-8 text-slate-700">{homeContent.aboutBody}</p>
          <Link
            href={externalLinks.privacyPolicy}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block text-sm font-semibold uppercase tracking-[0.12em] text-slate-900 hover:text-[var(--color-accent)]"
          >
            Politique de confidentialité
          </Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
            <Image src={images.about} alt="Rencontre professionnelle" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
