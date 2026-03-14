"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  Truck,
  Megaphone,
  Palette,
  Smartphone,
  LineChart,
} from "lucide-react";
import { useLanguage } from "@/lib/language";
import { SectionHeading } from "@/components/ui/section-heading";

const iconMap: Record<string, React.ElementType> = {
  ShoppingCart,
  Truck,
  Megaphone,
  Palette,
  Smartphone,
  LineChart,
};

export function Services() {
  const { t } = useLanguage();

  const colors = [
    "from-primary/10 to-primary/5 hover:from-primary/20 hover:to-primary/10",
    "from-secondary/10 to-secondary/5 hover:from-secondary/20 hover:to-secondary/10",
    "from-emerald/10 to-emerald/5 hover:from-emerald/20 hover:to-emerald/10",
    "from-accent/10 to-accent/5 hover:from-accent/20 hover:to-accent/10",
    "from-royal-blue/10 to-royal-blue/5 hover:from-royal-blue/20 hover:to-royal-blue/10",
    "from-terracotta/10 to-terracotta/5 hover:from-terracotta/20 hover:to-terracotta/10",
  ];

  const iconColors = [
    "text-primary",
    "text-secondary",
    "text-emerald",
    "text-accent",
    "text-royal-blue",
    "text-terracotta",
  ];

  return (
    <section id="services" className="relative py-20 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t.services.badge}
          title={t.services.title}
          subtitle={t.services.subtitle}
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service, index) => {
            const Icon = iconMap[service.icon] || ShoppingCart;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`group relative rounded-2xl bg-gradient-to-br ${colors[index]} p-8 border shadow-sm hover:shadow-xl transition-all duration-300 cursor-default`}
              >
                <div className={`mb-5 inline-flex rounded-xl bg-card p-3 shadow-sm ${iconColors[index]}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-card-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <div className="absolute top-4 right-4 h-20 w-20 rounded-full bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
