"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Pricing() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="relative py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t.pricing.badge}
          title={t.pricing.title}
          subtitle={t.pricing.subtitle}
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {t.pricing.plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={cn(
                "relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2",
                plan.highlighted
                  ? "bg-gradient-to-b from-primary to-terracotta-dark text-white shadow-2xl shadow-primary/20 ring-2 ring-primary scale-105 z-10"
                  : "bg-card border shadow-lg hover:shadow-xl"
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-accent px-4 py-1 text-sm font-bold text-accent-foreground shadow-lg">
                    {t.pricing.popular}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className={cn(
                  "text-xl font-bold",
                  plan.highlighted ? "text-white" : "text-card-foreground"
                )}>
                  {plan.name}
                </h3>
                <p className={cn(
                  "mt-1 text-sm",
                  plan.highlighted ? "text-white/80" : "text-muted-foreground"
                )}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <span className={cn(
                  "text-4xl font-extrabold",
                  plan.highlighted ? "text-white" : "text-foreground"
                )}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className={cn(
                    "text-sm",
                    plan.highlighted ? "text-white/70" : "text-muted-foreground"
                  )}>
                    {" "}{plan.period}
                  </span>
                )}
              </div>

              <ul className="mb-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={cn(
                      "h-5 w-5 shrink-0 mt-0.5",
                      plan.highlighted ? "text-accent" : "text-emerald"
                    )} />
                    <span className={cn(
                      "text-sm",
                      plan.highlighted ? "text-white/90" : "text-muted-foreground"
                    )}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className={cn(
                  "w-full",
                  plan.highlighted
                    ? "bg-white text-primary hover:bg-white/90"
                    : ""
                )}
                variant={plan.highlighted ? "default" : "outline"}
                size="lg"
                asChild
              >
                <a href="#contact">{plan.cta}</a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
