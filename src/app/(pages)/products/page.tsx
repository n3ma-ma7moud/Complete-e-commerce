"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Heart, Search, SlidersHorizontal, Star } from "lucide-react";
import type { Product, ProductsResponse } from "@/Interfaces/productinterface";
import { fallbackProducts } from "@/lib/catalog";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type SortValue = "featured" | "price-asc" | "price-desc" | "rating";

export default function ProductsPage() {
  const [requestedCategory, setRequestedCategory] = useState("All");
  const [requestedBrand, setRequestedBrand] = useState("All");
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(requestedCategory);
  const [brand, setBrand] = useState(requestedBrand);
  const [sort, setSort] = useState<SortValue>("featured");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get("category") || "All";
    const brandParam = params.get("brand") || "All";
    setRequestedCategory(categoryParam);
    setRequestedBrand(brandParam);
    setCategory(categoryParam);
    setBrand(brandParam);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    const apiUrl = new URL("https://ecommerce.routemisr.com/api/v1/products");
    apiUrl.searchParams.set("limit", "100");
    if (requestedCategory !== "All") apiUrl.searchParams.set("category[in]", requestedCategory);
    if (requestedBrand !== "All") apiUrl.searchParams.set("brand", requestedBrand);

    fetch(apiUrl.toString(), {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    })
      .then(async (response) => {
        if (!response.ok) throw new Error(`API returned ${response.status}`);
        return response.json() as Promise<ProductsResponse>;
      })
      .then((payload) => {
        if (!Array.isArray(payload.data) || payload.data.length === 0) throw new Error("Empty catalog");
        setProducts(payload.data);
        setUsingFallback(false);
      })
      .catch(() => {
        setProducts(fallbackProducts);
        setCategory("All");
        setBrand("All");
        setUsingFallback(true);
      })
      .finally(() => {
        window.clearTimeout(timeout);
        setLoading(false);
      });

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [requestedBrand, requestedCategory]);

  const categories = useMemo(
    () => [{ id: "All", name: "All categories" }, ...Array.from(new Map(products.map((product) => [product.category._id, { id: product.category._id, name: product.category.name }])).values())],
    [products],
  );
  const brands = useMemo(
    () => [{ id: "All", name: "All brands" }, ...Array.from(new Map(products.map((product) => [product.brand._id, { id: product.brand._id, name: product.brand.name }])).values())],
    [products],
  );

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === "All" || product.category._id === category;
      const matchesBrand = brand === "All" || product.brand._id === brand;
      const matchesQuery = !normalizedQuery || [product.title, product.brand.name, product.category.name]
        .some((value) => value.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesBrand && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.ratingsAverage - a.ratingsAverage;
      return 0;
    });
  }, [products, query, category, brand, sort]);

  return (
    <main className="min-h-screen bg-[#faf9f7] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#B43C36]">ShopMart collection</p>
            <h1 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Explore Products</h1>
            <p className="mt-2 text-sm text-gray-500">Search, filter, and compare everything in one place.</p>
          </div>
          <p className="text-sm font-medium text-gray-500">{visibleProducts.length} products</p>
        </div>

        {usingFallback && !loading && (
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">The live catalog is temporarily unavailable, so ShopMart is showing a ready-to-browse selection.</div>
        )}

        <section className="mb-8 grid gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-2 lg:grid-cols-[1fr_190px_190px_190px]">
          <label className="relative block">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by product, brand, or category" className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm outline-none transition focus:border-gray-400 focus:bg-white" />
          </label>
          <label className="relative block">
            <span className="sr-only">Filter by category</span>
            <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-12 w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm outline-none focus:border-gray-400 focus:bg-white">
              {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <label>
            <span className="sr-only">Filter by brand</span>
            <select value={brand} onChange={(event) => setBrand(event.target.value)} className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:border-gray-400 focus:bg-white">
              {brands.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort products</span>
            <select value={sort} onChange={(event) => setSort(event.target.value as SortValue)} className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:border-gray-400 focus:bg-white">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </section>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4" aria-label="Loading products">
            {Array.from({ length: 8 }).map((_, index) => <div key={index} className="h-[470px] animate-pulse rounded-[2rem] bg-white shadow-sm" />)}
          </div>
        ) : visibleProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-20 text-center">
            <h2 className="text-xl font-bold">No products found</h2>
            <p className="mt-2 text-sm text-gray-500">Try another search or clear the selected category.</p>
            <button onClick={() => { setQuery(""); setCategory("All"); setBrand("All"); }} className="mt-6 rounded-full bg-black px-6 py-3 text-sm font-bold text-white">Clear filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <Card key={product.id} className="group flex h-full flex-col gap-0 rounded-[2rem] border border-gray-100 bg-white p-4 shadow-none transition-all hover:-translate-y-1 hover:shadow-xl">
                <Link href={`/products/${product.id}`} className="flex flex-grow flex-col gap-3">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gray-50"><img src={product.imageCover} alt={product.title} loading="lazy" className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105" /></div>
                  <div className="flex flex-col gap-1 px-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{product.brand.name}</span>
                    <h2 className="min-h-[2.5rem] line-clamp-2 text-sm font-bold leading-tight text-black">{product.title}</h2>
                    <span className="text-xs text-gray-400">{product.category.name}</span>
                    <div className="mt-1 flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={12} className={index < Math.floor(product.ratingsAverage) ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"} />)}
                      <span className="ml-1 text-[10px] text-gray-400">({product.ratingsQuantity || 0})</span>
                    </div>
                    <p className="mt-2 text-lg font-bold text-black">EGP {product.price.toLocaleString()}</p>
                  </div>
                </Link>
                <div className="mt-4 flex items-center gap-2">
                  <Button asChild className="h-12 flex-grow rounded-xl bg-[#141414] text-sm font-semibold text-white hover:bg-black"><Link href={`/products/${product.id}`}>View Product</Link></Button>
                  <Link href={`/products/${product.id}`} aria-label={`View ${product.title}`} className="rounded-xl border border-gray-100 p-3.5 transition-colors hover:bg-red-50"><Heart size={18} /></Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
