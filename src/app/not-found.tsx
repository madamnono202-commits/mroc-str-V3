"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-lg"
      >
        {/* 404 Number */}
        <div className="relative mb-8">
          <span className="text-[10rem] font-extrabold leading-none text-muted/50 select-none sm:text-[12rem]">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
              <Home className="h-12 w-12 text-primary" />
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
          {t.error.notFound.title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          {t.error.notFound.description}
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              {t.error.notFound.cta}
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
