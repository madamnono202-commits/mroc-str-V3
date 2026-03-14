"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language";

const PARTNERS = [
  "Marjane", "Jumia", "Avito", "CIH Bank", "Inwi",
  "Maroc Telecom", "BMCE", "OCP", "RAM", "Wafa Assurance",
  "Attijariwafa", "LaVieEco",
];

export function TrustBar() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-muted/50 py-8">
      <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
        {t.hero.trustedBy}
      </p>
      <div className="relative flex overflow-hidden">
        <motion.div
          className="flex shrink-0 items-center gap-12 px-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: { repeat: Infinity, repeatType: "loop", duration: 30, ease: "linear" },
          }}
        >
          {[...PARTNERS, ...PARTNERS].map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="shrink-0 text-lg font-bold tracking-wider text-muted-foreground/50 transition-colors hover:text-primary"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
