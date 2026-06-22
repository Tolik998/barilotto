"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { pickLocale } from "@/lib/pick-locale";
import { features } from "@/data/features";
import {
  Beef,
  Flame,
  Martini,
  Mic2,
  Sun,
  ChefHat,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Beef,
  Flame,
  Martini,
  Mic2,
  Sun,
  ChefHat,
};

export default function Features() {
  const locale = useLocale();
  const t = useTranslations("features");

  return (
    <section className="relative py-24 md:py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 mt-14">
          {features.map((f, i) => {
            const Icon = iconMap[f.icon] ?? Flame;
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="bg-bg p-8 md:p-10 group"
              >
                <Icon className="text-accent mb-5" size={30} strokeWidth={1.5} />
                <h3 className="font-display text-xl mb-2.5">
                  {pickLocale(f.title, locale)}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {pickLocale(f.description, locale)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <span className="text-accent text-xs uppercase tracking-[0.3em]">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl md:text-5xl mt-3">{title}</h2>
      <div
        className={`ember-divider mt-6 max-w-[140px] ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}
