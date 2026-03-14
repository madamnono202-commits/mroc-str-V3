"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function Portfolio() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const filters = Object.entries(t.portfolio.filters) as [string, string][];
  const filteredItems = activeFilter === "all"
    ? t.portfolio.items
    : t.portfolio.items.filter((item) => item.category === activeFilter);

  const categoryColors: Record<string, string> = {
    ecommerce: "bg-primary/10 text-primary",
    web: "bg-secondary/10 text-secondary",
    mobile: "bg-emerald/10 text-emerald",
    branding: "bg-accent/10 text-accent",
  };

  return (
    <section id="portfolio" className="relative py-20 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t.portfolio.badge}
          title={t.portfolio.title}
          subtitle={t.portfolio.subtitle}
        />

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {filters.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                activeFilter === key
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card text-muted-foreground border hover:bg-muted hover:text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(selectedProject === item.id ? null : item.id)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-card shadow-lg border"
              >
                {/* Image Placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-muted to-border relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                        <ExternalLink className="h-8 w-8 text-primary" />
                      </div>
                      <p className="text-sm font-medium text-muted-foreground">{item.title}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm text-white">{item.description}</p>
                  </div>
                </div>

                <div className="p-5">
                  <span className={cn(
                    "inline-block rounded-full px-3 py-1 text-xs font-medium mb-3",
                    categoryColors[item.category] || "bg-muted text-muted-foreground"
                  )}>
                    {t.portfolio.filters[item.category as keyof typeof t.portfolio.filters]}
                  </span>
                  <h3 className="font-bold text-card-foreground">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
