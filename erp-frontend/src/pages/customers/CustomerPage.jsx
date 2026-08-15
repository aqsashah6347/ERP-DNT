import React from 'react';
import { motion } from 'framer-motion';
import { Search, Plus } from 'lucide-react';

export default function CustomerPage() {
  const customers = [
    { name: 'Tyrell Labs', status: 'VIP', revenue: '$11,683' },
    { name: 'Hooli Corp', status: 'Active', revenue: '$104,878' }
  ];

  return (
    <div className="p-8 bg-[#F8F9FB] min-h-screen">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
          <p className="text-slate-500 mt-1">Enterprise account management suite</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-2xl flex items-center gap-2 font-medium hover:scale-105 transition-transform">
          <Plus size={18} /> Add Customer
        </button>
      </div>

      <motion.div 
        className="bg-white/50 backdrop-blur-lg border border-white/50 p-6 rounded-[28px] shadow-sm"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      >
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
            <input className="w-full bg-white/50 pl-12 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-[#C7FF4A]" placeholder="Search accounts..." />
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="text-slate-400 text-sm border-b border-slate-100">
              <th className="pb-4 text-left font-medium">Account</th>
              <th className="pb-4 text-left font-medium">Status</th>
              <th className="pb-4 text-left font-medium">Revenue</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <motion.tr 
                key={i} 
                whileHover={{ backgroundColor: "rgba(199, 255, 74, 0.05)" }}
                className="border-b border-slate-100 last:border-0 cursor-pointer"
              >
                <td className="py-6 font-semibold">{c.name}</td>
                <td className="py-6"><span className="px-3 py-1 bg-[#C7FF4A]/20 text-[#2B3D00] rounded-full text-xs font-bold uppercase">{c.status}</span></td>
                <td className="py-6 font-mono">{c.revenue}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}