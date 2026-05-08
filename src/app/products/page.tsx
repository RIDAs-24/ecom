"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, X, SlidersHorizontal } from "lucide-react";
import { products, categories } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [isFilterOpen, setIsFilterOpen] = React.useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">ALL PRODUCTS</h1>
          <p className="text-slate-500">Explore our full range of premium tech and lifestyle goods.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input
              placeholder="Search products..."
              className="pl-10 rounded-2xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button
            variant="outline"
            className="rounded-2xl gap-2 md:hidden"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Filter className="h-4 w-4" /> Filters
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="hidden lg:block w-64 space-y-8">
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest mb-4">Categories</h3>
            <div className="flex flex-col gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`text-left px-4 py-2 rounded-xl text-sm transition-all ${
                    selectedCategory === category
                      ? "bg-indigo-600 text-white font-bold"
                      : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest mb-4">Price Range</h3>
            <div className="space-y-4">
              <input type="range" className="w-full accent-indigo-600" />
              <div className="flex justify-between text-xs text-slate-500 font-medium">
                <span>$0</span>
                <span>$1000+</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-indigo-600 text-white">
            <h4 className="font-bold mb-2">Member Discount</h4>
            <p className="text-xs text-indigo-100 mb-4">Sign up to get 15% off your first purchase.</p>
            <Button size="sm" className="bg-white text-indigo-600 hover:bg-slate-100 w-full rounded-xl">
              Sign Up
            </Button>
          </div>
        </aside>

        {/* Mobile Filter Drawer (Optional implementation) */}

        {/* Products Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm font-medium text-slate-500">
              Showing <span className="text-slate-900 dark:text-white">{filteredProducts.length}</span> products
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sort By:</span>
              <select className="bg-transparent text-sm font-bold focus:outline-none">
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Popularity</option>
              </select>
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24"
              >
                <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 mb-6">
                  <Search className="h-10 w-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">No products found</h3>
                <p className="text-slate-500">Try adjusting your search or filters.</p>
                <Button
                  variant="ghost"
                  className="mt-4 text-indigo-600 font-bold"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                >
                  Clear all filters
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
