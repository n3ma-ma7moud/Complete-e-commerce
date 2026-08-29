import Image from 'next/image';
import Link from "next/link";
import React from 'react';
import ProductActions from '@/components/ProductActions/ProductActions';
import { Star, ShoppingBag } from 'lucide-react';
import { getProduct, getProducts } from '@/lib/catalog';
import { notFound } from 'next/navigation';

export default async function ProductDetails({ params }: { params: Promise<{ productId: string }> }) {
    const { productId } = await params;

    const [product, allProducts] = await Promise.all([getProduct(productId), getProducts()]);
    if (!product) notFound();

    //  current product and take 4
    const relatedProducts = allProducts
        .filter(p => p.id !== productId)
        .slice(0, 4);

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="container mx-auto px-4 pt-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-20">

                    {/*  Thumbnails */}
                    <div className="hidden lg:flex lg:col-span-1 flex-col gap-4">
                        {product.images.slice(0, 4).map((img, idx) => (
                            <div key={idx} className="aspect-[3/4] border border-gray-100 rounded-sm overflow-hidden cursor-pointer hover:border-black transition-colors">
                                <Image
                                    src={img}
                                    alt={`${product.title} thumb ${idx}`}
                                    width={100}
                                    height={133}
                                    className="object-cover w-full h-full"
                                />
                            </div>
                        ))}
                    </div>

                    {/*  Main Image */}
                    <div className="lg:col-span-6">
                        <div className="relative aspect-[3/4] w-full bg-gray-50 rounded-sm overflow-hidden group">
                            <img src={product.imageCover} alt={product.title} className="h-full w-full object-contain p-8 transition-transform duration-700 group-hover:scale-105 lg:p-12" />
                        </div>
                    </div>

                    {/*  Product Info */}
                    <div className="lg:col-span-5 flex flex-col pt-8">
                        <div className="mb-6">
                            <h1 className="text-2xl lg:text-3xl font-bold text-black leading-tight mb-6 uppercase tracking-wide">
                                {product.title}
                            </h1>

                            <div className="text-sm text-gray-500 leading-relaxed max-w-lg mb-8">
                                {product.description}
                            </div>

                            <div className="text-3xl font-bold text-black mb-8">
                                EGP {product.price.toLocaleString()}
                            </div>
                        </div>

                        <hr className="border-gray-100 mb-10" />

                        <ProductActions product={product} />
                    </div>
                </div>

          
                <div className="border-t border-gray-100 pt-16">
                    <h2 className="text-2xl font-bold text-black mb-10 text-right font-arabic">منتجات قد تعجبك</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {relatedProducts.map((p) => (
                            <Link href={`/products/${p.id}`} key={p.id} className="group">
                                <div className="bg-white rounded-[2rem] p-4 flex flex-col h-full border border-gray-50 hover:shadow-xl transition-all duration-300">
                                    <div className="relative aspect-[4/5] w-full mb-4 bg-gray-50 rounded-[1.5rem] overflow-hidden">
                                        <img src={p.imageCover} alt={p.title} loading="lazy" className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-110" />
                                    </div>

                                    <div className="flex flex-col flex-grow px-2">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{p.brand.name}</span>
                                            <div className="flex items-center gap-1">
                                                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                                <span className="text-[10px] font-bold">{p.ratingsAverage}</span>
                                            </div>
                                        </div>

                                        <h3 className="text-sm font-bold text-black line-clamp-1 mb-1 uppercase tracking-tight">
                                            {p.title}
                                        </h3>

                                        <p className="text-[10px] text-gray-400 font-medium mb-3 italic">
                                            {p.category.name}
                                        </p>

                                        <div className="mt-auto pt-2 flex items-center justify-between border-t border-gray-50">
                                            <span className="text-sm font-bold text-black">EGP {p.price.toLocaleString()}</span>
                                            <button className="bg-black text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors">
                                                <ShoppingBag className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
