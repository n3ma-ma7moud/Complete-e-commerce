import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white text-black py-16 px-10 border-t border-gray-100">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">
                {/*  Info */}
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="bg-black text-white w-8 h-8 flex items-center justify-center font-bold">S</div>
                        <span className="text-xl font-bold tracking-tight">ShopMart</span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8">
                        Your one-stop destination for the latest technology, fashion, and lifestyle products.
                        Quality guaranteed with fast shipping and excellent customer service.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 text-gray-500 text-sm">
                            <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                            <span>123 Shop Street, Octoper City, DC 12345</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-500 text-sm">
                            <Phone className="w-5 h-5" />
                            <span>(+20) 01093333333</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-500 text-sm">
                            <Mail className="w-5 h-5" />
                            <span>support@shopmart.com</span>
                        </div>
                    </div>
                </div>

                {/* Links Columns */}
                <div>
                    <h3 className="font-bold text-sm uppercase tracking-wider mb-6">Shop</h3>
                    <ul className="space-y-4 text-gray-500 text-sm">
                        <li><Link href="/products" className="hover:text-black transition-colors">All Products</Link></li>
                        <li><Link href="/categories" className="hover:text-black transition-colors">Categories</Link></li>
                        <li><Link href="/brands" className="hover:text-black transition-colors">Brands</Link></li>
                        <li><Link href="/cart" className="hover:text-black transition-colors">Shopping Cart</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-sm uppercase tracking-wider mb-6">Customer Service</h3>
                    <ul className="space-y-4 text-gray-500 text-sm">
                        <li><Link href="/my-account" className="hover:text-black transition-colors">My Account</Link></li>
                        <li><Link href="/login" className="hover:text-black transition-colors">Login</Link></li>
                        <li><Link href="/register" className="hover:text-black transition-colors">Create Account</Link></li>
                    </ul>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
