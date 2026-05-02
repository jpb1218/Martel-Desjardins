"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

type FAQItemProps = {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
};

export function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border-b border-[var(--color-border)] py-6">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <span className="text-lg font-medium text-[var(--color-text-primary)]">{question}</span>
        {isOpen ? <Minus className="h-5 w-5 text-[var(--color-accent)]" /> : <Plus className="h-5 w-5 text-[var(--color-accent)]" />}
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pt-4 text-[var(--color-text-muted)]">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
