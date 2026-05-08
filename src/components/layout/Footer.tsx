import Link from "next/link";
import { FaFacebook, FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-12 md:py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        {/* Brand Section */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl leading-none">L</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white uppercase">
              Luxe
            </span>
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
            The world's leading premium e-commerce platform for high-end electronics and lifestyle products. Redefining quality since 2024.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors" aria-label="Twitter">
              <FaTwitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors" aria-label="Instagram">
              <FaInstagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors" aria-label="Facebook">
              <FaFacebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors" aria-label="Github">
              <FaGithub className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-8">Shop</h4>
          <ul className="space-y-4">
            <li><Link href="/products" className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors font-medium">All Products</Link></li>
            <li><Link href="/categories" className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors font-medium">Categories</Link></li>
            <li><Link href="/featured" className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors font-medium">Featured Drops</Link></li>
            <li><Link href="/new-arrivals" className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors font-medium">New Arrivals</Link></li>
          </ul>
        </div>

        {/* Support Section */}
        <div>
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-8">Support</h4>
          <ul className="space-y-4">
            <li><Link href="/faq" className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors font-medium">Help Center</Link></li>
            <li><Link href="/shipping" className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors font-medium">Shipping Policy</Link></li>
            <li><Link href="/returns" className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors font-medium">Easy Returns</Link></li>
            <li><Link href="/contact" className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors font-medium">Contact Us</Link></li>
          </ul>
        </div>

        {/* Newsletter Section */}
        <div className="bg-slate-200/50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800">
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-4">Newsletter</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            Subscribe to get early access to drops and exclusive offers.
          </p>
          <div className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
            <button className="bg-slate-900 dark:bg-indigo-600 text-white px-4 py-3 rounded-xl text-sm font-bold hover:bg-slate-800 dark:hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/10">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-200 dark:border-slate-800 mt-16 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          © 2024 Luxe E-Commerce Platform. All rights reserved.
        </p>
        <div className="flex gap-8">
          <Link href="/privacy" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms of Service</Link>
          <Link href="/cookies" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Cookies</Link>
        </div>
      </div>
    </footer>
  );
}
