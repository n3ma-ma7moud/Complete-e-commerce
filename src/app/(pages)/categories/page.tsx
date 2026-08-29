"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/Interfaces/productinterface";
import { fallbackProducts } from "@/lib/catalog";

const fallbackCategories = Array.from(new Map(fallbackProducts.map((product) => [product.category._id, product.category])).values());

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(fallbackCategories);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://ecommerce.routemisr.com/api/v1/categories?limit=100", { headers: { Accept: "application/json" } })
      .then(async (response) => {
        if (!response.ok) throw new Error("Categories unavailable");
        return response.json() as Promise<{ data?: Category[] }>;
      })
      .then((payload) => {
        if (payload.data?.length) setCategories(payload.data);
      })
      .catch(() => setCategories(fallbackCategories))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-[#faf9f7] px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B43C36]">Browse the catalog</p>
        <div className="mb-10 mt-2 flex items-end justify-between gap-4">
          <div><h1 className="text-3xl font-bold text-black sm:text-4xl">Categories</h1><p className="mt-2 text-sm text-gray-500">Choose a category to see all matching products.</p></div>
          {!loading && <span className="text-sm text-gray-500">{categories.length} categories</span>}
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loading ? Array.from({ length: 8 }).map((_, index) => <div key={index} className="aspect-[3/4] animate-pulse rounded-2xl bg-white" />) : categories.map((category) => (
            <Link href={`/products?category=${encodeURIComponent(category._id)}&categoryName=${encodeURIComponent(category.name)}`} key={category._id} className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
              <img src={category.image} alt={category.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-6 text-white"><h2 className="text-lg font-bold uppercase tracking-widest">{category.name}</h2><ArrowRight className="size-5 transition-transform group-hover:translate-x-1" /></div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
