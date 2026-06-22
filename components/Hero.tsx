"use client";

import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { pickLocale } from "@/lib/pick-locale";
import { hero } from "@/data/content";
import { restaurant } from "@/lib/restaurant";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const locale = useLocale();
  const t = useTranslations("hero");

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg"
    >
      {/* Ambient ember glow background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg to-[#1a0508]" />
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-secondary/20 blur-[120px]" />
        <div className="absolute left-1/4 bottom-0 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] rounded-full bg-glow/10 blur-[100px]" />
        <EmberParticles />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-accent text-xs md:text-sm uppercase tracking-[0.35em] mb-6"
        >
          Premium Grill &middot; Steakhouse &middot; {restaurant.city}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-6"
        >
          {pickLocale(hero.headline, locale)}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="text-muted text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {pickLocale(hero.subheadline, locale)}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={restaurant.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-bg px-8 py-3.5 text-sm uppercase tracking-[0.15em] font-medium hover:bg-text transition-colors w-full sm:w-auto text-center"
          >
            {pickLocale(hero.ctaPrimary, locale)}
          </a>
          <a
            href="#menu"
            className="border border-white/25 text-text px-8 py-3.5 text-sm uppercase tracking-[0.15em] hover:border-accent hover:text-accent transition-colors w-full sm:w-auto text-center"
          >
            {pickLocale(hero.ctaSecondary, locale)}
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">{t("scroll")}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}

// Slow-drifting ember particles — restrained, ambient, not decorative noise
function EmberParticles() {
  const particles = Array.from({ length: 14 }, (_, i) => i);
  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((i) => {
        const left = (i * 7.3) % 100;
        const size = 2 + (i % 3);
        const duration = 14 + (i % 5) * 3;
        const delay = i * 0.8;
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-accent/70"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              bottom: "-5%",
              boxShadow: "0 0 8px 2px rgba(216,179,106,0.5)",
            }}
            animate={{
              y: ["0%", "-110vh"],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
}
