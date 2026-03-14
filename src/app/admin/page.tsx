"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Package, FileText, Loader2, Trash2, Eye, Plus,
  LogOut, ImageIcon, Sparkles, Tag, DollarSign, Check
} from "lucide-react";
import { useProductStore, useAdminStore, type Product } from "@/lib/store";
import { Button } from "@/components/ui/button";

function LoginScreen({ onLogin }: { onLogin: (password: string) => boolean }) {
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm rounded-2xl border bg-card p-8 shadow-xl"
      >
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
            <span className="text-2xl font-bold text-primary-foreground">Z</span>
          </div>
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <p className="mt-1 text-sm text-muted-foreground">Zidni Store Dashboard</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const success = onLogin(password);
            if (!success) setLoginError(true);
          }}
        >
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setLoginError(false);
            }}
            placeholder="Mot de passe admin"
            className="w-full rounded-xl border bg-muted/50 px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {loginError && (
            <p className="mt-2 text-sm text-red-500">Mot de passe incorrect</p>
          )}
          <Button type="submit" className="mt-4 w-full">
            Connexion
          </Button>
        </form>
      </motion.div>
    </div>
  );
}

export default function AdminPage() {
  const { isAuthenticated, login, logout } = useAdminStore();
  const { products, addProduct, removeProduct } = useProductStore();

  // Product form state
  const [activeTab, setActiveTab] = useState<"products" | "blog">("products");
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [productPrice, setProductPrice] = useState("");
  const [aiResult, setAiResult] = useState<Partial<Product> | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Blog state
  const [blogTopic, setBlogTopic] = useState("");
  const [isGeneratingBlog, setIsGeneratingBlog] = useState(false);
  const [blogResult, setBlogResult] = useState<{ title: string; content: string; slug: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Upload & AI Analysis ---
  const handleImageUpload = useCallback(async (file: File) => {
    setIsUploading(true);
    setPreviewImage(URL.createObjectURL(file));

    try {
      const formData = new FormData();
      formData.append("file", file);
      const uploadRes = await fetch("/api/upload", { method: "POST", body: formData });
      const uploadData = await uploadRes.json();

      if (uploadData.success && productPrice) {
        setIsAnalyzing(true);
        const aiRes = await fetch("/api/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "analyze-product",
            imageBase64: uploadData.base64,
            price: productPrice,
            language: "fr",
          }),
        });
        const aiData = await aiRes.json();
        if (aiData.success) {
          setAiResult({
            ...aiData.result,
            images: [uploadData.url],
            price: parseFloat(productPrice) || 0,
            id: Date.now().toString(),
            slug: (aiData.result.name || "product")
              .toLowerCase()
              .replace(/\s+/g, "-")
              .replace(/[^a-z0-9-]/g, ""),
            inStock: true,
            createdAt: new Date().toISOString(),
          });
        }
        setIsAnalyzing(false);
      }
    } catch (error) {
      console.error("Upload/Analysis error:", error);
    } finally {
      setIsUploading(false);
      setIsAnalyzing(false);
    }
  }, [productPrice]);

  if (!isAuthenticated) {
    return <LoginScreen onLogin={login} />;
  }

  const handleSaveProduct = () => {
    if (!aiResult) return;
    const product: Product = {
      id: aiResult.id || Date.now().toString(),
      name: aiResult.name || "Nouveau Produit",
      description: aiResult.description || "",
      price: aiResult.price || 0,
      category: aiResult.category || "Other",
      tags: aiResult.tags || [],
      images: aiResult.images || [],
      features: aiResult.features || [],
      hooks: aiResult.hooks || [],
      seoTitle: aiResult.seoTitle || "",
      seoDescription: aiResult.seoDescription || "",
      inStock: true,
      createdAt: new Date().toISOString(),
      slug: aiResult.slug || Date.now().toString(),
    };

    addProduct(product);
    // Also save to API
    fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });

    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      setAiResult(null);
      setPreviewImage(null);
      setProductPrice("");
    }, 2000);
  };

  const handleGenerateBlog = async () => {
    if (!blogTopic.trim()) return;
    setIsGeneratingBlog(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "generate-blog", topic: blogTopic, language: "fr" }),
      });
      const data = await res.json();
      if (data.success) {
        setBlogResult(data.result);
      }
    } catch (error) {
      console.error("Blog generation error:", error);
    } finally {
      setIsGeneratingBlog(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg font-bold text-primary-foreground">Z</span>
            </div>
            <span className="text-lg font-bold">Admin Panel</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href="/" target="_blank"><Eye className="mr-1.5 h-4 w-4" />Voir le site</a>
            </Button>
            <Button variant="ghost" size="sm" onClick={logout}>
              <LogOut className="mr-1.5 h-4 w-4" />Deconnexion
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Tabs */}
        <div className="mb-8 flex gap-2">
          <button
            onClick={() => setActiveTab("products")}
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === "products" ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"
            }`}
          >
            <Package className="h-4 w-4" />
            Produits ({products.length})
          </button>
          <button
            onClick={() => setActiveTab("blog")}
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === "blog" ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"
            }`}
          >
            <FileText className="h-4 w-4" />
            Blog AI
          </button>
        </div>

        {/* Products Tab */}
        {activeTab === "products" && (
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Add Product */}
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <Plus className="h-5 w-5 text-primary" />
                Ajouter un Produit (AI)
              </h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Uploadez une image + prix — l&apos;IA genere tout automatiquement
              </p>

              {/* Price Input */}
              <div className="mb-4">
                <label className="mb-1.5 block text-sm font-medium">
                  <DollarSign className="mr-1 inline h-4 w-4" />
                  Prix (MAD)
                </label>
                <input
                  type="number"
                  value={productPrice}
                  onChange={(e) => setProductPrice(e.target.value)}
                  placeholder="ex: 299"
                  className="w-full rounded-xl border bg-muted/50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Image Upload */}
              <div
                onClick={() => productPrice && fileInputRef.current?.click()}
                className={`relative cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
                  productPrice ? "hover:border-primary hover:bg-primary/5" : "opacity-50 cursor-not-allowed"
                }`}
              >
                {previewImage ? (
                  <img src={previewImage} alt="Preview" className="mx-auto max-h-48 rounded-lg object-contain" />
                ) : (
                  <>
                    <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      {productPrice ? "Cliquez pour uploader une image" : "Entrez le prix d'abord"}
                    </p>
                  </>
                )}
                {(isUploading || isAnalyzing) && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-background/80 backdrop-blur-sm">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="mt-2 text-sm font-medium">
                      {isAnalyzing ? "🤖 AI analyse le produit..." : "Upload en cours..."}
                    </p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload(file);
                }}
              />

              {/* AI Result Preview */}
              {aiResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 rounded-xl border bg-muted/30 p-4"
                >
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                    <Sparkles className="h-4 w-4 text-accent" />
                    Resultat AI
                  </h3>
                  <div className="space-y-2 text-sm">
                    <p><strong>Nom:</strong> {aiResult.name}</p>
                    <p><strong>Categorie:</strong> {aiResult.category}</p>
                    <p><strong>Description:</strong> {aiResult.description?.slice(0, 200)}...</p>
                    {aiResult.tags && aiResult.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        <Tag className="h-3.5 w-3.5 text-muted-foreground" />
                        {aiResult.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-primary/10 px-2 py-0.5 text-xs">{tag}</span>
                        ))}
                      </div>
                    )}
                    {aiResult.hooks && aiResult.hooks.length > 0 && (
                      <div>
                        <strong>Marketing hooks:</strong>
                        <ul className="mt-1 list-inside list-disc text-muted-foreground">
                          {aiResult.hooks.map((hook, i) => <li key={i}>{hook}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                  <Button onClick={handleSaveProduct} className="mt-4 w-full" disabled={savedSuccess}>
                    {savedSuccess ? (
                      <><Check className="mr-1.5 h-4 w-4" />Sauvegarde!</>
                    ) : (
                      <><Package className="mr-1.5 h-4 w-4" />Sauvegarder le Produit</>
                    )}
                  </Button>
                </motion.div>
              )}
            </div>

            {/* Product List */}
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="mb-4 text-lg font-semibold">Produits ({products.length})</h2>
              {products.length === 0 ? (
                <div className="py-12 text-center text-muted-foreground">
                  <Package className="mx-auto h-12 w-12 opacity-50" />
                  <p className="mt-2">Aucun produit encore</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[600px] overflow-y-auto">
                  {products.map((product) => (
                    <div key={product.id} className="flex items-center gap-3 rounded-xl border p-3">
                      {product.images[0] && (
                        <img src={product.images[0]} alt={product.name} className="h-16 w-16 rounded-lg object-cover" />
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold truncate">{product.name}</h3>
                        <p className="text-xs text-muted-foreground">{product.category}</p>
                        <p className="text-sm font-bold text-primary">{product.price} MAD</p>
                      </div>
                      <button
                        onClick={() => {
                          // Clean up R2 images if stored there
                          product.images.forEach((img) => {
                            if (img.startsWith("/api/images/")) {
                              const key = img.replace("/api/images/", "");
                              fetch("/api/images", {
                                method: "DELETE",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ key }),
                              }).catch(() => {});
                            }
                          });
                          removeProduct(product.id);
                        }}
                        className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-500"
                        aria-label="Delete product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Blog Tab */}
        {activeTab === "blog" && (
          <div className="mx-auto max-w-2xl">
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <Sparkles className="h-5 w-5 text-accent" />
                Generateur de Blog AI
              </h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Entrez un sujet et l&apos;IA ecrit un article complet optimise SEO
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={blogTopic}
                  onChange={(e) => setBlogTopic(e.target.value)}
                  placeholder="ex: Les tendances e-commerce au Maroc en 2025"
                  className="flex-1 rounded-xl border bg-muted/50 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
                <Button onClick={handleGenerateBlog} disabled={isGeneratingBlog || !blogTopic.trim()}>
                  {isGeneratingBlog ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                </Button>
              </div>

              {blogResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 rounded-xl border bg-muted/30 p-4"
                >
                  <h3 className="mb-2 text-lg font-semibold">{blogResult.title}</h3>
                  <div className="prose prose-sm max-h-96 overflow-y-auto text-muted-foreground">
                    <pre className="whitespace-pre-wrap text-sm">{blogResult.content}</pre>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Slug: /blog/{blogResult.slug}</p>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
