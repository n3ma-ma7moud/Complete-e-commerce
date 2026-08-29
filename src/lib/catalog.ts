import type { Product, ProductsResponse } from "@/Interfaces/productinterface";

const makeProduct = (
  id: string,
  title: string,
  description: string,
  price: number,
  image: string,
  category: string,
  brand: string,
  rating: number,
): Product => ({
  id,
  _id: id,
  title,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  description,
  price,
  imageCover: image,
  images: [image],
  category: { _id: category, name: category, slug: category.toLowerCase(), image },
  brand: { _id: brand, name: brand, slug: brand.toLowerCase(), image },
  ratingsAverage: rating,
  ratingsQuantity: Math.round(rating * 26),
  sold: 0,
  quantity: 20,
  subcategory: [],
  createdAt: "",
  updatedAt: "",
});

export const fallbackProducts: Product[] = [
  makeProduct("fallback-watch", "Classic Leather Watch", "A refined everyday watch with a clean dial and a comfortable leather strap.", 1850, "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85", "Accessories", "Urban Time", 4.7),
  makeProduct("fallback-headphones", "Wireless Headphones", "Comfortable wireless headphones with balanced sound and an all-day battery.", 2499, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85", "Electronics", "Sound Lab", 4.6),
  makeProduct("fallback-perfume", "Signature Eau de Parfum", "A warm, modern fragrance created for day-to-night wear.", 1320, "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85", "Beauty", "Maison Rose", 4.8),
  makeProduct("fallback-shoes", "Everyday Sneakers", "Lightweight sneakers designed for comfort, movement, and versatile styling.", 2190, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", "Footwear", "Motion", 4.5),
  makeProduct("fallback-bag", "Minimal Leather Bag", "A structured carryall with practical storage and a timeless silhouette.", 2890, "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85", "Bags", "Studio Carry", 4.7),
  makeProduct("fallback-camera", "Compact Digital Camera", "A compact camera for sharp everyday photos and easy travel shooting.", 7490, "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85", "Electronics", "Focus", 4.6),
  makeProduct("fallback-glasses", "Modern Sunglasses", "Lightweight sunglasses with a modern frame and UV-protective lenses.", 990, "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85", "Accessories", "North Shade", 4.4),
  makeProduct("fallback-skincare", "Daily Skincare Set", "A gentle daily routine designed to cleanse, hydrate, and refresh the skin.", 1590, "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85", "Beauty", "Pure Form", 4.8),
];

export async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw new Error(`Products API returned ${response.status}`);
    const payload: ProductsResponse = await response.json();
    if (!Array.isArray(payload.data) || payload.data.length === 0) throw new Error("Products API returned no products");
    return payload.data;
  } catch {
    return fallbackProducts;
  }
}

export async function getProduct(productId: string): Promise<Product | undefined> {
  try {
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${productId}`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw new Error(`Product API returned ${response.status}`);
    const payload: { data?: Product } = await response.json();
    if (!payload.data) throw new Error("Product API returned no product");
    return payload.data;
  } catch {
    return fallbackProducts.find((product) => product.id === productId);
  }
}
