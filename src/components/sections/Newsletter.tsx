"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, CheckCircle, Shield } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-secondary via-royal-blue to-midnight" />
      <div className="absolute inset-0 moroccan-pattern opacity-20" />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
            <Mail className="h-7 w-7 text-white" />
          </div>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {t.newsletter.title}
          </h2>
          <p className="mt-3 text-lg text-white/70">
            {t.newsletter.subtitle}
          </p>

          <form onSubmit={handleSubmit} className="mt-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald/20 px-6 py-4 text-emerald-light backdrop-blur-sm"
              >
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">{t.newsletter.success}</span>
              </motion.div>
            ) : (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.newsletter.placeholder}
                  className="h-14 rounded-xl border-0 bg-white/10 px-5 text-white placeholder:text-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30 sm:w-80"
                  dir="ltr"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="h-14 bg-accent text-accent-foreground hover:bg-gold-light"
                >
                  {t.newsletter.cta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </form>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-white/50">
            <Shield className="h-3.5 w-3.5" />
            {t.newsletter.privacy}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
