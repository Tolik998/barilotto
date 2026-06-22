"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { restaurant } from "@/lib/restaurant";
import { SectionHeading } from "./Features";
import { MapPin, Phone, Clock, MessageCircle, Camera } from "lucide-react";

export default function Contact() {
  const locale = useLocale();
  const t = useTranslations("contact");

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-bg">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-14 items-start">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-7"
          >
            <InfoRow
              icon={<MapPin size={20} />}
              label={t("address")}
              value={locale === "kz" ? restaurant.addressKz : restaurant.address}
            />
            <InfoRow
              icon={<Phone size={20} />}
              label={t("phone")}
              value={restaurant.phone}
              href={restaurant.phoneHref}
            />
            <InfoRow
              icon={<Clock size={20} />}
              label={t("hours")}
              value={t("hoursValue")}
            />

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <a
                href={restaurant.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-accent text-bg px-6 py-3 text-sm uppercase tracking-wide hover:bg-text transition-colors"
              >
                <MessageCircle size={17} />
                {t("whatsapp")}
              </a>
              <a
                href={restaurant.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-white/20 text-text px-6 py-3 text-sm uppercase tracking-wide hover:border-accent hover:text-accent transition-colors"
              >
                <Camera size={17} />
                {t("instagram")}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="aspect-[4/3] w-full border border-white/10 relative overflow-hidden"
          >
            <iframe
              title="Barilotto location map"
              className="absolute inset-0 w-full h-full"
              loading="lazy"
              style={{ filter: "invert(0.9) hue-rotate(180deg) contrast(0.9)" }}
              src={`https://www.google.com/maps?q=${restaurant.coordinates.lat},${restaurant.coordinates.lng}&z=15&output=embed`}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4">
      <span className="text-accent mt-0.5">{icon}</span>
      <div>
        <p className="text-muted text-xs uppercase tracking-wide mb-1">{label}</p>
        <p className="text-text text-base">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} className="block hover:opacity-80 transition-opacity">
      {content}
    </a>
  ) : (
    content
  );
}
