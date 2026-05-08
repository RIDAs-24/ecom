"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CreditCard, Lock, ShieldCheck } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/lib/utils";

export default function CheckoutPage() {
  const { items, totalPrice } = useCartStore();
  const [isProcessing, setIsProcessing] = React.useState(false);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      alert("This is a demo. In a real app, you would be redirected to a payment gateway.");
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link href="/cart">
        <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all gap-2">
          <ArrowLeft className="h-4 w-4" /> Return to Cart
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Checkout Form */}
        <div className="lg:col-span-7">
          <h1 className="text-4xl font-black tracking-tight mb-8 uppercase">Shipping Information</h1>
          
          <form onSubmit={handleCheckout} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-slate-500">First Name</label>
                <Input placeholder="John" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-slate-500">Last Name</label>
                <Input placeholder="Doe" required />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-widest text-slate-500">Email Address</label>
              <Input type="email" placeholder="john@example.com" required />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-widest text-slate-500">Shipping Address</label>
              <Input placeholder="123 Luxury Lane" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-slate-500">City</label>
                <Input placeholder="New York" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-slate-500">State</label>
                <Input placeholder="NY" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-slate-500">ZIP Code</label>
                <Input placeholder="10001" required />
              </div>
            </div>

            <div className="pt-8">
              <h2 className="text-2xl font-black tracking-tight mb-6 uppercase">Payment Method</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl border-2 border-indigo-600 bg-indigo-600/5 flex items-center gap-4">
                  <CreditCard className="w-6 h-6 text-indigo-600" />
                  <div>
                    <p className="font-bold">Credit / Debit Card</p>
                    <p className="text-xs text-slate-500">Visa, Mastercard, AMEX</p>
                  </div>
                </div>
                <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4 opacity-50 cursor-not-allowed">
                  <div className="w-6 h-6 bg-slate-200 rounded-full" />
                  <div>
                    <p className="font-bold">PayPal</p>
                    <p className="text-xs text-slate-500">Coming Soon</p>
                  </div>
                </div>
              </div>
            </div>

            <Button size="lg" className="w-full rounded-2xl h-14 font-black" isLoading={isProcessing}>
              Complete Order <Lock className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5">
          <div className="p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 sticky top-32">
            <h2 className="text-2xl font-black mb-8 tracking-tight uppercase">Your Order</h2>
            
            <div className="max-h-64 overflow-y-auto mb-8 pr-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm truncate">{item.name}</h4>
                    <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-sm">{formatCurrency(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-8 border-t border-slate-200 dark:border-slate-800">
              <div className="flex justify-between text-sm text-slate-500">
                <span>Subtotal</span>
                <span>{formatCurrency(totalPrice())}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-500">
                <span>Shipping</span>
                <span className="text-emerald-500 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-sm text-slate-500">
                <span>Tax</span>
                <span>{formatCurrency(totalPrice() * 0.08)}</span>
              </div>
              <div className="flex justify-between text-xl font-black pt-4">
                <span>Total</span>
                <span>{formatCurrency(totalPrice() * 1.08)}</span>
              </div>
            </div>

            <div className="mt-8 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-500 flex-shrink-0" />
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                Your payment is encrypted and secure. We do not store your credit card information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
