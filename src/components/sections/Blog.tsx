"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { useLanguage } from "@/lib/language";
import { SectionHeading } from "@/components/ui/section-heading";

export function Blog() {
  const { t } = useLanguage();

  const categoryColors: Record<string, string> = {
    "E-Commerce": "bg-primary/10 text-primary",
    "Marketing": "bg-secondary/10 text-secondary",
    "SEO": "bg-emerald/10 text-emerald",
    "تجارة إلكترونية": "bg-primary/10 text-primary",
    "تسويق": "bg-secondary/10 text-secondary",
  };

  return (
    <section id="blog" className="relative py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t.blog.badge}
          title={t.blog.title}
          subtitle={t.blog.subtitle}
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {t.blog.items.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group rounded-2xl bg-card shadow-lg border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="aspect-[16/10] bg-gradient-to-br from-muted to-border relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${categoryColors[post.category] || "bg-muted text-muted-foreground"}`}>
                    {post.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime} {t.blog.readTime}
                  </span>
                </div>

                <h3 className="font-bold text-card-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                  {post.excerpt}
                </p>

                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all cursor-pointer">
                  {t.blog.readMore}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
