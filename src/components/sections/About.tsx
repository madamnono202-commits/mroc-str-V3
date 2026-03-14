"use client";

import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  const { t } = useLanguage();

  const values = [
    { icon: Target, ...t.about.mission, color: "text-primary bg-primary/10" },
    { icon: Eye, ...t.about.vision, color: "text-secondary bg-secondary/10" },
    { icon: Heart, ...t.about.values, color: "text-emerald bg-emerald/10" },
  ];

  return (
    <section id="about" className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 moroccan-pattern" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t.about.badge}
          title={t.about.title}
          subtitle={t.about.description}
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative rounded-2xl bg-card p-8 shadow-lg border hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`mb-6 inline-flex rounded-xl p-3 ${item.color}`}>
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.text}
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-gradient-to-r from-primary via-accent to-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Mini Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-3 gap-8 rounded-2xl bg-gradient-to-r from-primary to-secondary p-8 text-white"
        >
          <div className="text-center">
            <div className="text-3xl font-extrabold lg:text-4xl">+7</div>
            <div className="mt-1 text-sm text-white/80">{t.about.stats.years}</div>
          </div>
          <div className="text-center border-x border-white/20">
            <div className="text-3xl font-extrabold lg:text-4xl">+500</div>
            <div className="mt-1 text-sm text-white/80">{t.about.stats.clients}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold lg:text-4xl">+50</div>
            <div className="mt-1 text-sm text-white/80">{t.about.stats.cities}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
