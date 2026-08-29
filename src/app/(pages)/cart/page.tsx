"use client";

import React from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="bg-gray-50 p-8 rounded-full mb-6">
          <ShoppingBag size={48} className="text-gray-300" />
        </div>
        <h1 className="text-2xl font-bold text-black mb-2 uppercase tracking-wide">Your cart is empty</h1>
        <p className="text-gray-500 mb-8 max-w-md">
          Looks like you haven't added any premium essentials to your cart yet.
        </p>
        <Link href="/products">
          <Button className="bg-[#B43C36] hover:bg-red-800 text-white rounded-none px-8 py-6 uppercase tracking-widest font-bold text-xs">
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20 pt-10">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-black mb-10 uppercase tracking-widest">Shopping Bag ({cartCount})</h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
          {/* Cart Items */}
          <div className="space-y-8">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row gap-6 pb-8 border-b border-gray-100 last:border-0 group">
                <div className="relative w-full sm:w-40 aspect-[3/4] bg-gray-50 rounded-sm overflow-hidden flex-shrink-0">
                  <img src={item.imageCover} alt={item.title} className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105" />
                </div>

                <div className="flex flex-col flex-grow pt-2">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1">
                        {item.brand.name}
                      </span>
                      <h3 className="text-lg font-bold text-black uppercase leading-tight">
                        {item.title}
                      </h3>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors p-1"
                      title="Remove item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <p className="text-xs text-gray-500 mb-6 line-clamp-2 max-w-md italic">
                    {item.category.name}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center border border-gray-200 h-12 px-3 bg-white">
                      <button
                        onClick={() => updateQuantity(item.id, item.cartQuantity - 1)}
                        className="text-gray-400 hover:text-black transition-colors p-1"
                      >
                        <Minus size={14} />
                      </button>
                      <div className="w-10 text-center font-bold text-xs select-none">
                        {item.cartQuantity}
                      </div>
                      <button
                        onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}
                        className="text-gray-400 hover:text-black transition-colors p-1"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <div className="text-lg font-bold text-black">
                      EGP {(item.price * item.cartQuantity).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <aside className="h-fit border border-gray-100 bg-gray-50 p-7 lg:sticky lg:top-28">
            <h2 className="text-lg font-bold uppercase tracking-widest mb-6">Order Summary</h2>
            <div className="flex justify-between text-sm text-gray-600 mb-3"><span>Items</span><span>{cartCount}</span></div>
            <div className="flex justify-between text-sm text-gray-600 mb-6"><span>Delivery</span><span>Calculated at checkout</span></div>
            <div className="flex justify-between border-t border-gray-200 pt-5 text-lg font-bold"><span>Total</span><span>EGP {cartTotal.toLocaleString()}</span></div>
            <Link href="/checkout" className="mt-7 block w-full bg-[#B43C36] px-6 py-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-red-800">Proceed to Checkout</Link>
            <button onClick={clearCart} className="mt-3 w-full px-6 py-3 text-xs font-semibold text-gray-500 hover:text-red-700">Clear cart</button>
          </aside>
        </div>
      </div>
    </div>
  );
}
