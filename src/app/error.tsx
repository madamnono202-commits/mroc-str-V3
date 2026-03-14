"use client";

import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-lg"
      >
        <div className="relative mb-8">
          <span className="text-[10rem] font-extrabold leading-none text-muted/50 select-none sm:text-[12rem]">
            500
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-24 w-24 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="h-12 w-12 text-destructive" />
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
          {t.error.server.title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          {t.error.server.description}
        </p>

        <div className="mt-8">
          <Button size="lg" onClick={reset}>
            <RefreshCw className="h-4 w-4" />
            {t.error.server.cta}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
