"use client";

import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { Product } from '@/Interfaces/productinterface';

interface ProductActionsProps {
    product: Product;
}

const ProductActions: React.FC<ProductActionsProps> = ({ product }) => {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    const increment = () => setQuantity((prev) => prev + 1);
    const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

    const handleAddToCart = () => {
        addToCart(product, quantity);

    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row gap-4">
                {/* Quantity  */}
                <div className="flex items-center border border-gray-200 h-14 px-4 bg-white select-none">
                    <button
                        onClick={decrement}
                        className="text-gray-400 hover:text-black transition-colors p-1"
                        aria-label="Decrease quantity"
                    >
                        <Minus size={16} />
                    </button>
                    <div className="w-12 text-center font-bold text-sm">
                        {quantity}
                    </div>
                    <button
                        onClick={increment}
                        className="text-gray-400 hover:text-black transition-colors p-1"
                        aria-label="Increase quantity"
                    >
                        <Plus size={16} />
                    </button>
                </div>

                {/* Add to Cart Button */}
                <Button
                    onClick={handleAddToCart}
                    className="flex-grow h-14 bg-[#B43C36] hover:bg-red-800 text-white rounded-none uppercase tracking-[0.2em] font-bold text-xs flex items-center justify-center gap-3 transition-all active:scale-[0.98]"
                >
                    <ShoppingBag size={18} />
                    Add To Cart
                </Button>
            </div>
        </div>
    );
};

export default ProductActions;
