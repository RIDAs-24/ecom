"use client";

import * as React from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Star, ShieldCheck, Truck, RefreshCw, ShoppingCart, ArrowLeft } from "lucide-react";
import { products } from "@/lib/data";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Button onClick={() => router.push("/products")}>Back to Products</Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Button
        variant="ghost"
        className="mb-8 pl-0 hover:pl-2 transition-all gap-2"
        onClick={() => router.back()}
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  width={200} 
                  height={200} 
                  className="object-cover h-full" 
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 rounded-full bg-indigo-600/10 text-indigo-600 text-xs font-bold uppercase tracking-widest">
                {product.category}
              </span>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="h-4 w-4 fill-current" />
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{product.rating}</span>
                <span className="text-sm font-medium text-slate-500">({product.reviews} reviews)</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-6">
              {formatCurrency(product.price)}
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="flex flex-col gap-4 mb-10">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-2">
                <button className="px-2 font-bold">-</button>
                <span className="px-4 font-bold">1</span>
                <button className="px-2 font-bold">+</button>
              </div>
              <Button
                className="flex-1 rounded-2xl h-14 text-lg font-bold shadow-xl shadow-indigo-500/20"
                onClick={() => addItem(product)}
              >
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-10 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <Truck className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-bold">Free Shipping</p>
                <p className="text-xs text-slate-500">On all orders over $100</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-bold">2 Year Warranty</p>
                <p className="text-xs text-slate-500">Full manufacturer protection</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <RefreshCw className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-bold">30-Day Returns</p>
                <p className="text-xs text-slate-500">No questions asked policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
