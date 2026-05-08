"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag, Zap, Shield, Truck } from "lucide-react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/Button";

export default function Home() {
  const featuredProducts = products.filter((p) => p.isFeatured);

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent dark:from-slate-950 dark:via-slate-950/80 z-10" />
          <Image
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
            alt="Hero Background"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6"
            >
              New Collection 2024
            </motion.span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none mb-6">
              REDEFINE YOUR <br />
              <span className="text-indigo-600">LIFESTYLE.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-lg leading-relaxed">
              Discover a curated collection of premium electronics and accessories designed for the modern era. Performance meets elegance.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products">
                <Button size="lg" className="rounded-2xl px-10">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/categories">
                <Button size="lg" variant="outline" className="rounded-2xl px-10">
                  View Categories
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Element */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-20 top-1/2 -translate-y-1/2 hidden lg:block w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"
        />
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {[
          { icon: ShoppingBag, title: "Curated Selection", desc: "Only the best products for our customers." },
          { icon: Zap, title: "Fast Delivery", desc: "Next day shipping on all orders over $100." },
          { icon: Shield, title: "Secure Payment", desc: "Your data is protected by industry standards." },
          { icon: Truck, title: "Free Returns", desc: "30-day hassle-free return policy." },
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 flex items-center justify-center mb-4">
              <feature.icon className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="font-bold mb-2">{feature.title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto w-full px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">FEATURED PRODUCTS</h2>
            <div className="h-1.5 w-24 bg-indigo-600 rounded-full" />
          </div>
          <Link href="/products">
            <Button variant="ghost" className="text-indigo-600 font-bold">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto w-full px-6">
        <div className="relative rounded-[3rem] overflow-hidden bg-slate-900 dark:bg-indigo-950 p-12 md:p-24 text-center">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
              alt="CTA Background"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
              READY TO UPGRADE <br /> YOUR TECH?
            </h2>
            <p className="text-indigo-200 text-lg mb-10 max-w-2xl mx-auto">
              Join over 50,000+ tech enthusiasts and get early access to our limited drops and exclusive members-only pricing.
            </p>
            <Button size="lg" className="bg-white text-indigo-900 hover:bg-slate-100 rounded-2xl px-12 h-14 text-lg">
              Get Started Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
