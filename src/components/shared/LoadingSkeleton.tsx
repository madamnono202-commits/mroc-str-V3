"use client";

import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn("skeleton rounded-lg", className)} />
  );
}

export function PageLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav skeleton */}
      <div className="h-16 bg-card border-b">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-4 h-full">
          <Skeleton className="h-8 w-32" />
          <div className="hidden lg:flex items-center gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-5 w-16" />
            ))}
          </div>
          <Skeleton className="h-9 w-24" />
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="h-[80vh] bg-muted flex items-center justify-center">
        <div className="text-center space-y-4 max-w-2xl px-4">
          <Skeleton className="h-6 w-40 mx-auto" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-3/4 mx-auto" />
          <Skeleton className="h-6 w-2/3 mx-auto" />
          <div className="flex justify-center gap-4 pt-4">
            <Skeleton className="h-12 w-40" />
            <Skeleton className="h-12 w-40" />
          </div>
        </div>
      </div>

      {/* Content skeleton */}
      <div className="py-20 px-4">
        <div className="mx-auto max-w-7xl">
          <Skeleton className="h-6 w-32 mx-auto" />
          <Skeleton className="h-10 w-96 mx-auto mt-4" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl border p-6">
                <Skeleton className="h-12 w-12 rounded-xl" />
                <Skeleton className="h-6 w-3/4 mt-4" />
                <Skeleton className="h-4 w-full mt-2" />
                <Skeleton className="h-4 w-5/6 mt-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
