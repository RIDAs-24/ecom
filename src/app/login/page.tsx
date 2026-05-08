"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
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
          <h1 className="text-3xl font-black tracking-tight mb-2 uppercase">Welcome Back</h1>
          <p className="text-slate-500 text-sm">Enter your credentials to access your account</p>
        </div>

        <div className="space-y-4 mb-8">
          <Button variant="outline" className="w-full rounded-2xl h-12 gap-3 font-bold">
            <FaGoogle className="w-5 h-5" /> Sign in with Google
          </Button>
          <Button variant="outline" className="w-full rounded-2xl h-12 gap-3 font-bold">
            <FaGithub className="w-5 h-5" /> Sign in with GitHub
          </Button>
        </div>

        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest">
            <span className="bg-white dark:bg-slate-900 px-4 text-slate-500 font-bold">Or continue with</span>
          </div>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Email</label>
            <Input type="email" placeholder="name@example.com" required className="rounded-2xl" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Password</label>
              <Link href="#" className="text-xs font-bold text-indigo-600">Forgot password?</Link>
            </div>
            <Input type="password" placeholder="••••••••" required className="rounded-2xl" />
          </div>

          <Button size="lg" className="w-full rounded-2xl h-14 font-black mt-4 shadow-lg shadow-indigo-500/20">
            Sign In
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-8">
          Don't have an account?{" "}
          <Link href="/register" className="text-indigo-600 font-bold hover:underline">
            Register now
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
