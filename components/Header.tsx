"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { restaurant } from "@/lib/restaurant";
import { Menu, X } from "lucide-react";

const sections = [
  { id: "menu", key: "menu" },
  { id: "gallery", key: "gallery" },
  { id: "contact", key: "contact" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-bg/90 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-18 py-3">
        <Link href="/" className="font-display text-2xl tracking-wide text-text">
          Barilotto
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-sm uppercase tracking-[0.15em] text-muted hover:text-accent transition-colors"
            >
              {t(s.key)}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider">
            <Link
              href={pathname}
              locale="ru"
              className={locale === "ru" ? "text-accent" : "text-muted hover:text-text"}
            >
              RU
            </Link>
            <span className="text-muted/40">/</span>
            <Link
              href={pathname}
              locale="kz"
              className={locale === "kz" ? "text-accent" : "text-muted hover:text-text"}
            >
              KZ
            </Link>
          </div>
          <a
            href={restaurant.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-accent text-accent text-xs uppercase tracking-[0.15em] px-5 py-2.5 hover:bg-accent hover:text-bg transition-colors"
          >
            {t("reserve")}
          </a>
        </div>

        <button
          aria-label="Menu"
          className="lg:hidden text-text"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-bg border-t border-white/5 px-5 py-6 flex flex-col gap-5">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              className="text-base uppercase tracking-wider text-muted hover:text-accent"
            >
              {t(s.key)}
            </a>
          ))}
          <div className="flex items-center gap-3 text-sm uppercase tracking-wider pt-2">
            <Link href={pathname} locale="ru" className={locale === "ru" ? "text-accent" : "text-muted"}>
              RU
            </Link>
            <span className="text-muted/40">/</span>
            <Link href={pathname} locale="kz" className={locale === "kz" ? "text-accent" : "text-muted"}>
              KZ
            </Link>
          </div>
          <a
            href={restaurant.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-accent text-accent text-center text-sm uppercase tracking-[0.15em] px-5 py-3 mt-1"
          >
            {t("reserve")}
          </a>
        </div>
      )}
    </header>
  );
}
