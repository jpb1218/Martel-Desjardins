"use client";

import { motion } from "framer-motion";
import { homeContent } from "@/lib/content";
import { teamMembers } from "@/lib/team";
import { TeamCard } from "@/components/ui/TeamCard";
import { Button } from "@/components/ui/Button";

export function TeamSection() {
  return (
    <section className="section-light section-space">
      <div className="mx-auto w-full max-w-[1280px] px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label text-slate-500">{homeContent.teamLabel}</p>
          <h2 className="section-title-dark">{homeContent.teamTitle}</h2>
        </motion.div>
        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {teamMembers.slice(0, 4).map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <TeamCard name={member.name} title={member.title} photo={member.photo} />
            </motion.div>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/equipe" className="bg-slate-900 text-white hover:bg-slate-700">
            Voir toute l&apos;équipe
          </Button>
        </div>
      </div>
    </section>
  );
}
