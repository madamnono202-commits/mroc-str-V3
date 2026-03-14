"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language";
import { useCountUp } from "@/hooks/useCountUp";

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value, 2500);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-extrabold text-white lg:text-5xl xl:text-6xl">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-sm text-white/70 sm:text-base">{label}</div>
    </div>
  );
}

export function Stats() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-terracotta-dark to-secondary" />
      <div className="absolute inset-0 moroccan-pattern opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            {t.stats.badge}
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {t.stats.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {t.stats.items.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
