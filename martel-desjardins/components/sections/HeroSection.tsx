"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BarChart3 } from "lucide-react";
import { homeContent, images } from "@/lib/content";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[86vh] items-end overflow-hidden bg-[var(--color-bg-primary)] pb-20 pt-28">
      <Image
        src={images.hero}
        alt="Bureau comptable"
        fill
        className="object-cover opacity-25"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(200,169,110,0.2),transparent_35%)]" />
      <div className="relative mx-auto grid w-full max-w-[1280px] gap-10 px-6 lg:grid-cols-[1.1fr_auto] lg:items-end">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl font-serif text-[42px] leading-tight text-[var(--color-text-primary)] md:text-[72px] md:leading-[1.05]"
          >
            {homeContent.heroTitle}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-6 max-w-2xl text-base leading-7 text-[var(--color-text-muted)]"
          >
            {homeContent.heroSubtitle}
          </motion.p>
          <div className="mt-8">
            <Button href="/contact">Nous contacter</Button>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden rounded-[4px] border border-[var(--color-border)] bg-[rgba(200,169,110,0.08)] p-6 lg:flex lg:items-center lg:justify-center"
        >
          <BarChart3 className="h-14 w-14 text-[var(--color-accent)]" />
        </motion.div>
      </div>
    </section>
  );
}
