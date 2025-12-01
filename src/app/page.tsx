"use client";

import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import productsData from "@/data/products.json";
import { Header } from "@/components/Header";
import { PromoBanner } from "@/components/PromoBanner";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductCard } from "@/components/ProductCard";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";

export default function Home() {
  const { items, total } = useCart();
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(productsData.map((p) => p.category));
    return Array.from(cats);
  }, []);

  // Filter products
  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-background pb-24">
      <Header onCartClick={() => router.push("/order")} />

      <main className="max-w-md mx-auto w-full">
        <PromoBanner />

        {/* Search Bar */}
        <div className="px-4 py-2 sticky top-[64px] z-30 bg-background/95 backdrop-blur-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search coffee, meals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-secondary rounded-full pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Product Grid */}
        <div className="p-4 grid grid-cols-1 gap-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="h-32">
                <ProductCard product={product as Product} />
              </div>
            ))
          ) : (
            <div className="text-center py-10 text-muted-foreground">
              <p>No products found.</p>
            </div>
          )}
        </div>
      </main>

      {/* Floating Cart Notification */}
      {items.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-50 max-w-md mx-auto">
          <button
            onClick={() => router.push("/order")}
            className="w-full bg-primary text-primary-foreground p-4 rounded-xl shadow-xl flex items-center justify-between animate-in slide-in-from-bottom-4 fade-in duration-300 active:scale-[0.98] transition-transform"
          >
            <div className="flex flex-col items-start">
              <span className="font-bold">{items.reduce((acc, item) => acc + item.quantity, 0)} Items</span>
              <span className="text-sm opacity-90">View Order</span>
            </div>
            <span className="font-bold text-lg">{formatPrice(total)}</span>
          </button>
        </div>
      )}
    </div>
  );
}
