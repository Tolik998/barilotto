"use client";

import { useTranslations } from "next-intl";
import { restaurant } from "@/lib/restaurant";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-display text-xl">{restaurant.name}</p>
          <p className="text-muted text-xs mt-1">{t("tagline")}</p>
        </div>
        <p className="text-muted text-xs">
          &copy; {year} {restaurant.name}. {t("rights")}.
        </p>
      </div>
    </footer>
  );
}
