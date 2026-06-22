"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { pickLocale } from "@/lib/pick-locale";
import { gallery } from "@/data/gallery";
import { SectionHeading } from "./Features";
import ImagePlaceholder from "./ImagePlaceholder";

export default function Gallery() {
  const locale = useLocale();
  const t = useTranslations("gallery");

  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-14">
          {gallery.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              className={i % 7 === 0 ? "col-span-2 row-span-2" : ""}
            >
              <ImagePlaceholder
                label={pickLocale(img.alt, locale)}
                className={`w-full ${i % 7 === 0 ? "aspect-square" : "aspect-square"}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
