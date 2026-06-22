"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { pickLocale } from "@/lib/pick-locale";
import { drinks } from "@/data/drinks";
import { SectionHeading } from "./Features";

export default function Drinks() {
  const locale = useLocale();
  const t = useTranslations("drinks");
  const currency = useTranslations("menu")("currency");

  return (
    <section className="relative py-24 md:py-32 bg-bg">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 mt-14">
          {drinks.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
            >
              <h3 className="font-display text-xl text-accent mb-5">
                {pickLocale(cat.title, locale)}
              </h3>
              <div className="space-y-4">
                {cat.items.map((item) => (
                  <div key={item.id} className="flex justify-between gap-4">
                    <div>
                      <p className="text-text text-sm">{pickLocale(item.name, locale)}</p>
                      <p className="text-muted text-xs mt-0.5">
                        {pickLocale(item.description, locale)}
                      </p>
                    </div>
                    <span className="text-muted text-sm whitespace-nowrap shrink-0">
                      {item.price.toLocaleString("ru-RU")} {currency}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
