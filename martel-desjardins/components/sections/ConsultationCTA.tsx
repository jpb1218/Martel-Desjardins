"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { homeContent, images } from "@/lib/content";
import { Button } from "@/components/ui/Button";

export function ConsultationCTA() {
  return (
    <section className="relative overflow-hidden section-space">
      <Image src={images.consultation} alt="Montréal" fill className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-[rgba(10,10,15,0.82)]" />
      <div className="relative mx-auto w-full max-w-[1280px] px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="section-title-light">{homeContent.consultTitle}</h2>
          <p className="mt-3 text-[var(--color-text-muted)]">{homeContent.consultSubtitle}</p>
        </motion.div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <article className="rounded-[4px] border border-[var(--color-border)] bg-[rgba(17,17,24,0.85)] p-8 text-[var(--color-text-primary)]">
            <h3 className="text-[22px] font-semibold">Services aux entreprises</h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-muted)]">
              <li>Fiscalité</li>
              <li>Expertise comptable</li>
              <li>Services financiers</li>
              <li>Juricomptabilité</li>
            </ul>
            <div className="mt-6">
              <Button href="/contact">Prendre rendez-vous</Button>
            </div>
          </article>
          <article className="rounded-[4px] border border-[var(--color-border)] bg-[rgba(17,17,24,0.85)] p-8 text-[var(--color-text-primary)]">
            <h3 className="text-[22px] font-semibold">Services aux particuliers</h3>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-text-muted)]">
              <li>Fiscalité (particuliers)</li>
              <li>Planification successorale</li>
              <li>Déclarations de revenus</li>
              <li>Conseils fiscaux</li>
            </ul>
            <div className="mt-6">
              <Button href="/contact">Prendre rendez-vous</Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
