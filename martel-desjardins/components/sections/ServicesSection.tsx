"use client";

import { motion } from "framer-motion";
import { Building2, UserRound, ArrowRight } from "lucide-react";
import { homeContent } from "@/lib/content";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Button } from "@/components/ui/Button";

export function ServicesSection() {
  return (
    <section className="section-dark section-space">
      <div className="mx-auto w-full max-w-[1280px] px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label">{homeContent.servicesLabel}</p>
          <h2 className="section-title-light">{homeContent.servicesTitle}</h2>
          <p className="mt-3 text-[var(--color-text-muted)]">{homeContent.servicesSubtitle}</p>
        </motion.div>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <ServiceCard
            icon={<Building2 className="h-5 w-5" />}
            title="Services aux entreprises"
            items={[
              "Fiscalité (entreprises)",
              "Expertise comptable",
              "Services financiers",
              "Organisation générale",
              "Support aux administrateurs",
            ]}
            href="/services#entreprises"
            cta="En savoir plus"
          />
          <ServiceCard
            icon={<UserRound className="h-5 w-5" />}
            title="Services aux particuliers"
            items={[
              "Fiscalité (particuliers)",
              "Juricomptabilité",
              "Services financiers",
              "Support aux administrateurs",
            ]}
            href="/services#particuliers"
            cta="En savoir plus"
          />
          <article className="flex h-full flex-col justify-between rounded-[4px] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8">
            <div>
              <p className="section-label">Par où commencer?</p>
              <p className="mt-4 text-lg text-[var(--color-text-primary)]">
                Contactez-nous et nous pourrons vous guider vers le bon service.
              </p>
            </div>
            <div className="mt-8">
              <Button href="/contact" className="w-full justify-center">
                <span className="inline-flex items-center gap-2">
                  Nous contacter <ArrowRight className="h-4 w-4" />
                </span>
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
