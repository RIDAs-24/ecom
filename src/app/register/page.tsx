"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-2xl shadow-indigo-500/5"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-xl font-bold tracking-tight">LUXE</span>
          </Link>
          <h1 className="text-3xl font-black tracking-tight mb-2 uppercase">Create Account</h1>
          <p className="text-slate-500 text-sm">Join the Luxe community today</p>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
            <Input placeholder="John Doe" required className="rounded-2xl" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Email</label>
            <Input type="email" placeholder="name@example.com" required className="rounded-2xl" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Password</label>
            <Input type="password" placeholder="••••••••" required className="rounded-2xl" />
          </div>

          <div className="flex items-center gap-2 ml-1">
            <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" required />
            <label className="text-xs text-slate-500">
              I agree to the <Link href="#" className="text-indigo-600 font-bold">Terms of Service</Link> and <Link href="#" className="text-indigo-600 font-bold">Privacy Policy</Link>
            </label>
          </div>

          <Button size="lg" className="w-full rounded-2xl h-14 font-black mt-4 shadow-lg shadow-indigo-500/20">
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-8">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-600 font-bold hover:underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
