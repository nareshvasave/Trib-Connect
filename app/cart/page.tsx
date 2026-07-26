'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import { ShoppingBag, CreditCard, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const [isPaid, setIsPaid] = useState(false);

  const cartItems = [
    { ...MOCK_PRODUCTS[0], qty: 1 },
    { ...MOCK_PRODUCTS[2], qty: 2 },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const delivery = 80;
  const total = subtotal + delivery;

  const handleCheckout = () => {
    setIsPaid(true);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="liquid-glass rounded-3xl p-6 text-center space-y-2 border border-emerald-500/20">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto">
          <ShoppingBag className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
          Shopping Cart & Tribal Checkout
        </h1>
      </div>

      {!isPaid ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-3">
            {cartItems.map((item) => (
              <GlassCard key={item.id} className="p-4 flex items-center space-x-4">
                <img src={item.images[0]} alt={item.title} className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-xs text-gray-800 dark:text-gray-100">{item.title}</h4>
                  <p className="text-[10px] text-gray-400">By {item.artisanName}</p>
                  <span className="font-extrabold text-xs text-emerald-500 block mt-1">₹{item.price} x {item.qty}</span>
                </div>
              </GlassCard>
            ))}
          </div>

          <GlassCard className="p-5 space-y-4 h-fit">
            <h3 className="font-bold text-sm text-gray-800 dark:text-gray-100 border-b border-gray-200/20 pb-2">
              Order Summary
            </h3>
            <div className="space-y-2 text-xs text-gray-600 dark:text-gray-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Tribal Postal Shipping</span>
                <span>₹{delivery}</span>
              </div>
              <div className="flex justify-between font-extrabold text-sm text-emerald-600 dark:text-emerald-400 border-t border-gray-200/20 pt-2">
                <span>Total Amount</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-bold text-xs shadow-lg hover:from-emerald-500 hover:to-emerald-400 transition-all flex items-center justify-center space-x-2"
            >
              <CreditCard className="w-4 h-4" />
              <span>Pay via Razorpay / UPI</span>
            </button>
          </GlassCard>
        </div>
      ) : (
        <GlassCard className="p-8 text-center space-y-4 border border-emerald-500/40">
          <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
          <h2 className="text-lg font-extrabold text-gray-800 dark:text-gray-100">
            Order Placed Successfully!
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
            Thank you for supporting indigenous tribal artisans. Your order tracking ID is <strong>#ADV-99412</strong>.
          </p>
          <Link
            href="/marketplace"
            className="inline-block py-2 px-6 rounded-full bg-emerald-600 text-white font-bold text-xs shadow-md"
          >
            Back to Marketplace
          </Link>
        </GlassCard>
      )}
    </div>
  );
}
