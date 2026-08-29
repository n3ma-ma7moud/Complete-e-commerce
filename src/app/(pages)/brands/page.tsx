"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Brand } from "@/Interfaces/productinterface";
import { fallbackProducts } from "@/lib/catalog";

const fallbackBrands = Array.from(new Map(fallbackProducts.map((product) => [product.brand._id, product.brand])).values());

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>(fallbackBrands);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://ecommerce.routemisr.com/api/v1/brands?limit=100", { headers: { Accept: "application/json" } })
      .then(async (response) => {
        if (!response.ok) throw new Error("Brands unavailable");
        return response.json() as Promise<{ data?: Brand[] }>;
      })
      .then((payload) => {
        if (payload.data?.length) setBrands(payload.data);
      })
      .catch(() => setBrands(fallbackBrands))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-[#faf9f7] px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B43C36]">Shop your favorites</p>
        <div className="mb-10 mt-2 flex items-end justify-between gap-4">
          <div><h1 className="text-3xl font-bold text-black sm:text-4xl">Brands</h1><p className="mt-2 text-sm text-gray-500">Choose a brand to view all of its available products.</p></div>
          {!loading && <span className="text-sm text-gray-500">{brands.length} brands</span>}
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {loading ? Array.from({ length: 8 }).map((_, index) => <div key={index} className="h-60 animate-pulse rounded-2xl bg-white" />) : brands.map((brand) => (
            <Link href={`/products?brand=${encodeURIComponent(brand._id)}&brandName=${encodeURIComponent(brand.name)}`} key={brand._id} className="group flex h-60 flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="h-32 w-full"><img src={brand.image} alt={brand.name} loading="lazy" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="mt-5 flex w-full items-center justify-between border-t border-gray-100 pt-4"><span className="font-bold text-gray-700">{brand.name}</span><ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
