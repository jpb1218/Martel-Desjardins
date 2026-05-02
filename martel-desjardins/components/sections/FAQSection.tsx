"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { faqItems, homeContent } from "@/lib/content";
import { FAQItem } from "@/components/ui/FAQItem";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-dark section-space">
      <div className="mx-auto w-full max-w-[920px] px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label">{homeContent.faqLabel}</p>
          <h2 className="section-title-light">{homeContent.faqTitle}</h2>
        </motion.div>
        <div className="mt-8">
          {faqItems.map((item, index) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
