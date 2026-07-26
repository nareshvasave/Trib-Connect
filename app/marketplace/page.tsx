'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import { Product } from '@/lib/types';
import { ShoppingBag, Star, ShoppingCart, Filter, Sparkles, Check } from 'lucide-react';
import Link from 'next/link';

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [cartCount, setCartCount] = useState<number>(0);
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const categories = ['ALL', 'HANDICRAFT', 'ORGANIC_FOOD', 'PAINTING', 'TEXTILE'];

  const filteredProducts = selectedCategory === 'ALL'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleAddToCart = (id: string) => {
    setCartCount(prev => prev + 1);
    setAddedItemIds(prev => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAddedItemIds(prev => ({ ...prev, [id]: false }));
    }, 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header & Cart Summary */}
      <div className="liquid-glass rounded-3xl p-6 flex flex-col md:flex-row justify-between items-center gap-4 border border-emerald-500/20">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center space-x-2 justify-center md:justify-start">
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              TRIFED & Artisan Verified
            </span>
          </div>
          <h1 className="text-xl font-extrabold bg-gradient-to-r from-emerald-600 via-amber-500 to-emerald-400 bg-clip-text text-transparent">
            Adivasi Organic & Handicrafts Marketplace
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Directly support indigenous artisans, forest gatherers, and tribal SHGs with 100% fair pricing.
          </p>
        </div>

        <Link
          href="/cart"
          className="flex items-center space-x-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg transition-all"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>My Cart ({cartCount})</span>
        </Link>
      </div>

      {/* Category Filters */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all shrink-0 ${
              selectedCategory === cat
                ? 'bg-amber-500 text-white shadow-md scale-105'
                : 'liquid-glass text-gray-700 dark:text-gray-300 hover:text-amber-500'
            }`}
          >
            {cat.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredProducts.map((prd) => (
          <GlassCard key={prd.id} className="p-0 overflow-hidden flex flex-col justify-between">
            <div>
              <div className="relative aspect-square">
                <img src={prd.images[0]} alt={prd.title} className="w-full h-full object-cover" />
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-black/60 text-amber-300 backdrop-blur-md">
                  {prd.tribeOrigin}
                </span>
              </div>

              <div className="p-3.5 space-y-1.5">
                <div className="flex items-center space-x-1 text-amber-400 text-xs">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="font-bold text-gray-800 dark:text-gray-200">{prd.rating}</span>
                </div>
                <h3 className="font-bold text-xs text-gray-800 dark:text-gray-100 line-clamp-2">
                  {prd.title}
                </h3>
                <p className="text-[10px] text-gray-400 font-medium">By {prd.artisanName}</p>
              </div>
            </div>

            <div className="p-3.5 pt-0 flex justify-between items-center">
              <span className="font-extrabold text-sm text-emerald-600 dark:text-emerald-400">
                ₹{prd.price}
              </span>
              <button
                onClick={() => handleAddToCart(prd.id)}
                className={`p-2 rounded-xl text-white font-bold text-xs shadow-md transition-all flex items-center space-x-1 ${
                  addedItemIds[prd.id] ? 'bg-emerald-500' : 'bg-amber-500 hover:bg-amber-600'
                }`}
              >
                {addedItemIds[prd.id] ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
