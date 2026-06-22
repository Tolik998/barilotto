"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { pickLocale } from "@/lib/pick-locale";
import { faq } from "@/data/faq";
import { SectionHeading } from "./Features";
import { Plus } from "lucide-react";

export default function Faq() {
  const locale = useLocale();
  const t = useTranslations("faq");
  const [openId, setOpenId] = useState<string | null>(faq[0]?.id ?? null);

  return (
    <section className="relative py-24 md:py-32 bg-surface">
      <div className="max-w-3xl mx-auto px-6">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <div className="mt-14 divide-y divide-white/5">
          {faq.map((item) => {
            const isOpen = item.id === openId;
            return (
              <div key={item.id} className="py-5">
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-text text-base md:text-lg font-display">
                    {pickLocale(item.question, locale)}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-accent shrink-0"
                  >
                    <Plus size={20} />
                  </motion.span>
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
                      <p className="text-muted text-sm leading-relaxed pt-3 pr-8">
                        {pickLocale(item.answer, locale)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
