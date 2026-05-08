"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Plus, LayoutDashboard, Package, Users, BarChart3, Search, MoreHorizontal, Edit, Trash } from "lucide-react";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatCurrency } from "@/lib/utils";

export default function AdminPage() {
  const [activeTab, setActiveTab] = React.useState("products");

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Admin Sidebar */}
      <aside className="w-full lg:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-6 space-y-8">
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">L</span>
          </div>
          <span className="text-xl font-bold tracking-tight">LUXE <span className="text-xs text-indigo-600 font-black ml-1 uppercase">Admin</span></span>
        </div>

        <nav className="space-y-2">
          {[
            { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
            { id: "products", icon: Package, label: "Products" },
            { id: "orders", icon: BarChart3, label: "Orders" },
            { id: "customers", icon: Users, label: "Customers" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === item.id
                  ? "bg-indigo-600 text-white"
                  : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-center">
            <p className="text-xs text-slate-500 mb-2 font-bold">Admin Status</p>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-black">Online</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-x-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-2 uppercase">Product Management</h1>
            <p className="text-slate-500">Add, edit, and manage your store's inventory.</p>
          </div>
          <Button className="rounded-2xl h-12 px-6 gap-2 font-black shadow-lg shadow-indigo-500/20">
            <Plus className="w-5 h-5" /> Add New Product
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: "Total Products", value: products.length, trend: "+2 this week" },
            { label: "Active Orders", value: "48", trend: "+12.5% vs last month" },
            { label: "Monthly Revenue", value: "$124,590", trend: "+24% growth" },
          ].map((stat, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">{stat.label}</p>
              <h3 className="text-3xl font-black mb-2">{stat.value}</h3>
              <p className="text-xs text-emerald-500 font-bold">{stat.trend}</p>
            </div>
          ))}
        </div>

        {/* Product Table */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-xl shadow-slate-200/20 dark:shadow-none">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input placeholder="Search inventory..." className="pl-10 rounded-xl" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-xl font-bold">Filter</Button>
              <Button variant="outline" size="sm" className="rounded-xl font-bold">Export</Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50">
                  <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Product</th>
                  <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Category</th>
                  <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Price</th>
                  <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500">Stock</th>
                  <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-slate-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden flex-shrink-0">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <span className="font-bold text-sm truncate max-w-[200px]">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-500">{product.category}</td>
                    <td className="px-6 py-4 text-sm font-black">{formatCurrency(product.price)}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-black uppercase tracking-widest">
                        In Stock
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-indigo-600">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors text-slate-400 hover:text-red-500">
                          <Trash className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <p className="text-xs text-slate-500 font-medium">Showing 1 to {products.length} of {products.length} products</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-lg px-4" disabled>Previous</Button>
              <Button variant="outline" size="sm" className="rounded-lg px-4" disabled>Next</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
