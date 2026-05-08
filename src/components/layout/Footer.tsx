import Link from "next/link";
import { Facebook, Instagram, Twitter, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              LUXE
            </span>
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs">
            The world's leading premium e-commerce platform for high-end electronics and lifestyle products.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <Twitter className="w-5 h-5 text-slate-400 hover:text-indigo-600 cursor-pointer" />
            <Instagram className="w-5 h-5 text-slate-400 hover:text-indigo-600 cursor-pointer" />
            <Facebook className="w-5 h-5 text-slate-400 hover:text-indigo-600 cursor-pointer" />
            <Github className="w-5 h-5 text-slate-400 hover:text-indigo-600 cursor-pointer" />
          </div>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Shop</h4>
          <ul className="space-y-4">
            <li><Link href="/products" className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600">All Products</Link></li>
            <li><Link href="/categories" className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600">Categories</Link></li>
            <li><Link href="/featured" className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600">Featured</Link></li>
            <li><Link href="/new-arrivals" className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600">New Arrivals</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Support</h4>
          <ul className="space-y-4">
            <li><Link href="/faq" className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600">FAQ</Link></li>
            <li><Link href="/shipping" className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600">Shipping</Link></li>
            <li><Link href="/returns" className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600">Returns</Link></li>
            <li><Link href="/contact" className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Newsletter</h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Subscribe to receive updates, access to exclusive deals, and more.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-slate-200 dark:border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-500">© 2024 Luxe E-Commerce. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="text-xs text-slate-500 hover:text-indigo-600">Privacy Policy</Link>
          <Link href="/terms" className="text-xs text-slate-500 hover:text-indigo-600">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
