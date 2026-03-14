"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Filter, ShoppingBag, Star } from "lucide-react";
import { useProductStore } from "@/lib/store";
import { useLanguage } from "@/lib/language";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const CATEGORIES = [
  { id: "all", fr: "Tous", ar: "الكل" },
  { id: "Electronics", fr: "Electronique", ar: "إلكترونيات" },
  { id: "Fashion", fr: "Mode", ar: "أزياء" },
  { id: "Beauty", fr: "Beaute", ar: "جمال" },
  { id: "Home", fr: "Maison", ar: "منزل" },
  { id: "Sports", fr: "Sports", ar: "رياضة" },
  { id: "Food", fr: "Alimentation", ar: "غذاء" },
  { id: "Kids", fr: "Enfants", ar: "أطفال" },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function ProductsPage() {
  const { products } = useProductStore();
  const { locale } = useLanguage();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const isAr = locale === "ar";

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === "all" || p.category === category;
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, search, category]);

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        {/* Hero Banner */}
        <section className="bg-gradient-to-br from-secondary via-secondary/90 to-primary py-16">
          <div className="mx-auto max-w-7xl px-4 text-center text-white">
            <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
              {isAr ? "منتجاتنا" : "Nos Produits"}
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-white/70">
              {isAr
                ? "اكتشف مجموعة واسعة من المنتجات عالية الجودة بأسعار تنافسية"
                : "Decouvrez une large selection de produits de qualite a prix competitifs"}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-12">
          {/* Search & Filters */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isAr ? "البحث عن منتج..." : "Rechercher un produit..."}
                className="w-full rounded-xl border bg-muted/50 py-3 pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
              <Filter className="h-4 w-4 shrink-0 text-muted-foreground" />
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    category === cat.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  {isAr ? cat.ar : cat.fr}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center">
              <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground/30" />
              <h2 className="mt-4 text-xl font-semibold">
                {isAr ? "لا توجد منتجات بعد" : "Aucun produit trouve"}
              </h2>
              <p className="mt-2 text-muted-foreground">
                {isAr ? "المنتجات ستظهر هنا قريباً" : "Les produits apparaitront ici bientot"}
              </p>
            </div>
          ) : (
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filteredProducts.map((product) => (
                <motion.a
                  key={product.id}
                  href={`/products/${product.slug}`}
                  variants={item}
                  className="group overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    {product.images[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <ShoppingBag className="h-12 w-12 text-muted-foreground/30" />
                      </div>
                    )}
                    {product.hooks?.[0] && (
                      <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                        {product.hooks[0]}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-1 text-accent">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    <h3 className="mt-2 line-clamp-1 font-semibold">{product.name}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-lg font-bold text-primary">{product.price} MAD</span>
                      <Button size="sm" variant="outline">
                        {isAr ? "عرض" : "Voir"}
                      </Button>
                    </div>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
