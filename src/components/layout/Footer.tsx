"use client";

import { motion } from "framer-motion";
import { ArrowUp, Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";
import { useLanguage } from "@/lib/language";

export function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
  ];

  return (
    <footer className="relative bg-midnight text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <span className="text-xl font-bold text-white">Z</span>
              </div>
              <span className="text-xl font-bold">
                Zidni<span className="text-primary">Store</span>
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white/70 transition-all hover:bg-primary hover:text-white"
                  aria-label={link.label}
                >
                  <link.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/80">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-3">
              {[
                { label: t.nav.home, href: "#home" },
                { label: t.nav.about, href: "#about" },
                { label: t.nav.services, href: "#services" },
                { label: t.nav.portfolio, href: "#portfolio" },
                { label: t.nav.blog, href: "#blog" },
                { label: t.nav.contact, href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/80">
              {t.footer.ourServices}
            </h3>
            <ul className="space-y-3">
              {t.services.items.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-white/60 transition-colors hover:text-primary"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/80">
              {t.footer.contactUs}
            </h3>
            <ul className="space-y-3">
              <li className="text-sm text-white/60">{t.contact.info.address}</li>
              <li>
                <a href={`tel:${t.contact.info.phone.replace(/\s/g, "")}`} className="text-sm text-white/60 hover:text-primary transition-colors" dir="ltr">
                  {t.contact.info.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${t.contact.info.email}`} className="text-sm text-white/60 hover:text-primary transition-colors">
                  {t.contact.info.email}
                </a>
              </li>
              <li className="text-sm text-white/60">{t.contact.info.hours}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} ZidniStore. {t.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-white/50 hover:text-primary transition-colors">
              {t.footer.privacy}
            </a>
            <a href="#" className="text-xs text-white/50 hover:text-primary transition-colors">
              {t.footer.terms}
            </a>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        onClick={scrollToTop}
        className="fixed bottom-24 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/50"
        aria-label={t.footer.backToTop}
      >
        <ArrowUp className="h-5 w-5" />
      </motion.button>
    </footer>
  );
}
