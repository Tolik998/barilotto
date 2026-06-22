"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { pickLocale } from "@/lib/pick-locale";
import { signatureDishes } from "@/data/signature-dishes";
import { SectionHeading } from "./Features";
import ImagePlaceholder from "./ImagePlaceholder";

export default function Signature() {
  const locale = useLocale();
  const t = useTranslations("signature");
  const currency = useTranslations("menu")("currency");

  return (
    <section className="relative py-24 md:py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {signatureDishes.map((dish, i) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group border border-white/5 hover:border-accent/40 transition-colors"
            >
              <ImagePlaceholder
                label={dish.image}
                className="h-56 w-full"
              />
              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display text-xl leading-snug">
                    {pickLocale(dish.title, locale)}
                  </h3>
                  <span className="text-accent font-display text-lg whitespace-nowrap">
                    {dish.price.toLocaleString("ru-RU")} {currency}
                  </span>
                </div>
                <p className="text-muted text-sm leading-relaxed">
                  {pickLocale(dish.description, locale)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
