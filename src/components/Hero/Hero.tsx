"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const products = [
    {
        name: "Silk Lingerie Set",
        image: "https://ecommerce.routemisr.com/Route-Academy-categories/1681511865180.jpeg",

    },
    {
        name: "Luxury Rose Perfume",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",

    },
    {
        name: "Elegant Jewelry",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",

    }
];

const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
        }, 4200);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative w-full min-h-[500px] bg-white flex flex-col md:flex-row items-center justify-between px-10 py-16 overflow-hidden">


            {/* Left Content */}
            <div className="md:w-1/2 flex flex-col items-start text-left z-10">
                <h4 className="text-xl md:text-3xl font-serif font-bold text-[#140C2F] leading-tight mb-4">
                    Welcome to ShopMart
                </h4>
                <p className="text-lg text-gray-700 max-w-lg leading-relaxed mb-8">
                    Discover the latest technology, fashion, and lifestyle products.
                    Quality guaranteed with fast shipping and excellent customer service.
                </p>

                <Link
                    href="/products"
                    className="group flex items-center bg-[#B43C36] text-white px-8 py-3 rounded-none text-lg font-semibold uppercase tracking-widest hover:bg-red-800 transition-colors"
                >
                    Shop Now
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </Link>
            </div>

            {/* Right Carousel */}
            <div className="md:w-1/2 flex items-center justify-center mt-10 md:mt-0 relative h-[400px] w-full">
                {products.map((product, index) => (
                    <div
                        key={index}
                        className={`absolute transition-opacity duration-500 ease-in-out flex flex-col items-center ${index === currentIndex ? "opacity-100" : "opacity-0 invisible"
                            }`}
                    >
                        {/* Main Product Container (Red Background like image) */}
                        <div className="bg-red-600 p-8 shadow-2xl relative">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-64 h-80 object-cover border-4 border-white"
                            />

                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Hero;
