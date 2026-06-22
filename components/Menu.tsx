"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { pickLocale } from "@/lib/pick-locale";
import { menu } from "@/data/menu";
import { SectionHeading } from "./Features";
import {
  Salad,
  Soup,
  UtensilsCrossed,
  Flame,
  ChefHat,
  Pizza,
  CakeSlice,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Salad,
  Soup,
  UtensilsCrossed,
  Flame,
  ChefHat,
  Pizza,
  CakeSlice,
};

export default function Menu() {
  const locale = useLocale();
  const t = useTranslations("menu");
  const [active, setActive] = useState(menu[0].id);

  const activeCategory = menu.find((c) => c.id === active) ?? menu[0];

  return (
    <section id="menu" className="relative py-24 md:py-32 bg-surface">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        <p className="text-muted text-center max-w-xl mx-auto mt-5 text-sm md:text-base">
          {t("subtitle")}
        </p>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mt-12">
          {menu.map((cat) => {
            const Icon = iconMap[cat.icon] ?? UtensilsCrossed;
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs md:text-sm uppercase tracking-wide border transition-colors ${
                  isActive
                    ? "bg-accent text-bg border-accent"
                    : "border-white/10 text-muted hover:border-accent/50 hover:text-accent"
                }`}
              >
                <Icon size={16} strokeWidth={1.6} />
                {pickLocale(cat.title, locale)}
              </button>
            );
          })}
        </div>

        {/* Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7"
          >
            {activeCategory.items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between gap-4 pb-5 border-b border-white/5"
              >
                <div>
                  <h4 className="text-text text-base mb-1">
                    {pickLocale(item.name, locale)}
                  </h4>
                  <p className="text-muted text-xs leading-relaxed max-w-sm">
                    {pickLocale(item.description, locale)}
                  </p>
                </div>
                <span className="text-accent font-display text-base whitespace-nowrap shrink-0">
                  {item.price.toLocaleString("ru-RU")} {t("currency")}
                </span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
