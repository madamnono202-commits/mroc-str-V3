"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Truck, Shield, RotateCcw, ChevronLeft, Tag } from "lucide-react";
import Link from "next/link";
import { useProductStore, useCartStore } from "@/lib/store";
import { useLanguage } from "@/lib/language";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

export default function ProductPage() {
  const params = useParams();
  const slug = params.id as string;
  const { products } = useProductStore();
  const { addItem } = useCartStore();
  const { locale } = useLanguage();

  const product = products.find((p) => p.slug === slug || p.id === slug);
  const isAr = locale === "ar";

  if (!product) {
    return (
      <>
        <Header />
        <main className="flex min-h-screen items-center justify-center pt-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold">
              {isAr ? "المنتج غير موجود" : "Produit non trouve"}
            </h1>
            <Button asChild className="mt-4">
              <Link href="/products">
                <ChevronLeft className="mr-1.5 h-4 w-4" />
                {isAr ? "العودة للمنتجات" : "Retour aux produits"}
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20">
        <div className="mx-auto max-w-7xl px-4 py-12">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">{isAr ? "الرئيسية" : "Accueil"}</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary">{isAr ? "المنتجات" : "Produits"}</Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative overflow-hidden rounded-2xl bg-muted"
            >
              {product.images[0] ? (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="aspect-square w-full object-cover"
                />
              ) : (
                <div className="flex aspect-square items-center justify-center">
                  <ShoppingCart className="h-24 w-24 text-muted-foreground/20" />
                </div>
              )}
              {product.hooks?.[0] && (
                <span className="absolute left-4 top-4 rounded-full bg-accent px-4 py-1.5 text-sm font-bold text-accent-foreground">
                  {product.hooks[0]}
                </span>
              )}
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col"
            >
              <span className="text-sm font-medium text-primary">{product.category}</span>
              <h1 className="mt-2 text-3xl font-bold lg:text-4xl">{product.name}</h1>

              {/* Rating */}
              <div className="mt-3 flex items-center gap-2">
                <div className="flex text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(4.8/5)</span>
              </div>

              {/* Price */}
              <div className="mt-6">
                <span className="text-4xl font-bold text-primary">{product.price} MAD</span>
                {product.originalPrice && (
                  <span className="ml-3 text-xl text-muted-foreground line-through">
                    {product.originalPrice} MAD
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="mt-6 leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              {/* Features */}
              {product.features.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold">{isAr ? "المميزات" : "Caracteristiques"}</h3>
                  <ul className="mt-2 space-y-1.5">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-0.5 text-primary">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tags */}
              {product.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  {product.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Add to Cart */}
              <div className="mt-8 flex gap-3">
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={() => addItem(product.id)}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  {isAr ? "أضف إلى السلة" : "Ajouter au Panier"}
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a
                    href={`https://wa.me/212600000000?text=${encodeURIComponent(`Je suis interesse par: ${product.name} - ${product.price} MAD`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 grid grid-cols-3 gap-4 rounded-xl border p-4">
                <div className="flex flex-col items-center gap-1 text-center">
                  <Truck className="h-5 w-5 text-primary" />
                  <span className="text-xs font-medium">{isAr ? "توصيل سريع" : "Livraison Rapide"}</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-center">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="text-xs font-medium">{isAr ? "ضمان الجودة" : "Qualite Garantie"}</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-center">
                  <RotateCcw className="h-5 w-5 text-primary" />
                  <span className="text-xs font-medium">{isAr ? "إرجاع مجاني" : "Retour Gratuit"}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
