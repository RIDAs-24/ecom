"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Laptop, Watch, Camera, Armchair, Keyboard, ChevronRight } from "lucide-react";
import { categories } from "@/lib/data";

const categoryIcons: Record<string, any> = {
  "Electronics": Laptop,
  "Accessories": Watch,
  "Photography": Camera,
  "Furniture": Armchair,
  "Computing": Keyboard,
  "All": ChevronRight
};

export default function CategoriesPage() {
  const displayCategories = categories.filter(c => c !== "All");

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 uppercase">Product Categories</h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
          Browse our collections of premium goods curated for quality and style.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayCategories.map((category, i) => {
          const Icon = categoryIcons[category] || ChevronRight;
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 hover:shadow-2xl transition-all"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-3xl bg-indigo-600/10 flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                  <Icon className="w-10 h-10 text-indigo-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-black mb-3">{category}</h3>
                <p className="text-sm text-slate-500 mb-8 px-4">
                  Explore our latest range of high-end {category.toLowerCase()} selected by our experts.
                </p>
                <Link href={`/products?category=${category}`}>
                  <button className="flex items-center gap-2 text-indigo-600 font-black uppercase text-xs tracking-widest hover:gap-4 transition-all">
                    Explore Collection <ChevronRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Featured Banner */}
      <div className="mt-20 relative rounded-[3rem] overflow-hidden bg-indigo-600 p-12 md:p-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
          <div className="text-white">
            <h2 className="text-3xl md:text-5xl font-black mb-4">CAN'T FIND WHAT YOU NEED?</h2>
            <p className="text-indigo-100 text-lg max-w-xl">
              Our personal shoppers are ready to help you find the perfect product for your lifestyle.
            </p>
          </div>
          <Link href="/contact">
            <button className="bg-white text-indigo-600 px-10 py-5 rounded-2xl font-black shadow-xl hover:bg-slate-50 transition-colors">
              Contact Concierge
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
