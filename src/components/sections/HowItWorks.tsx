"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language";
import { SectionHeading } from "@/components/ui/section-heading";

export function HowItWorks() {
  const { t } = useLanguage();

  const colors = [
    { bg: "bg-primary", text: "text-primary", light: "bg-primary/10" },
    { bg: "bg-secondary", text: "text-secondary", light: "bg-secondary/10" },
    { bg: "bg-emerald", text: "text-emerald", light: "bg-emerald/10" },
    { bg: "bg-accent", text: "text-accent", light: "bg-accent/10" },
  ];

  return (
    <section id="how-it-works" className="relative py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t.howItWorks.badge}
          title={t.howItWorks.title}
          subtitle={t.howItWorks.subtitle}
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {t.howItWorks.steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative text-center"
            >
              {/* Connector Line */}
              {index < t.howItWorks.steps.length - 1 && (
                <div className="absolute top-10 left-1/2 hidden w-full border-t-2 border-dashed border-border lg:block" />
              )}

              {/* Step Number */}
              <div className="relative mx-auto mb-6">
                <div className={`mx-auto flex h-20 w-20 items-center justify-center rounded-2xl ${colors[index].bg} text-white shadow-lg`}>
                  <span className="text-2xl font-extrabold">{String(step.number).padStart(2, "0")}</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-card-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
