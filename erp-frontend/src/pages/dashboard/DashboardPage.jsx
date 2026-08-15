import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react';

const BentoCard = ({ children, className, delay = 0 }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
    className={`bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[28px] p-6 relative overflow-hidden ${className}`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent pointer-events-none" />
    {children}
  </motion.div>
);

export default function DashboardPage() {
  return (
    <div className="p-8 bg-[#F8F9FB] min-h-screen">
      <div className="grid grid-cols-12 gap-6 auto-rows-[200px]">
        {/* Revenue Hero Card */}
        <BentoCard className="col-span-12 md:col-span-8 row-span-2 bg-gradient-to-br from-[#C7FF4A] to-[#A3D900]">
          <h2 className="text-black/60 font-medium">Total Revenue</h2>
          <p className="text-5xl font-bold mt-2">$142,800</p>
          <div className="mt-auto inline-flex items-center gap-2 px-3 py-1 bg-black/5 rounded-full text-sm font-semibold">
            <TrendingUp size={16} /> +24% vs last month
          </div>
        </BentoCard>

        {/* Mini Stats */}
        <BentoCard className="col-span-6 md:col-span-2">
          <Users className="mb-2 text-[#C7FF4A]" />
          <h3 className="text-sm text-slate-500">Customers</h3>
          <p className="text-2xl font-bold">9,221</p>
        </BentoCard>

        <BentoCard className="col-span-6 md:col-span-2">
          <Activity className="mb-2 text-[#C7FF4A]" />
          <h3 className="text-sm text-slate-500">Burn Rate</h3>
          <p className="text-2xl font-bold">21.4%</p>
        </BentoCard>

        {/* Additional Bento Layout space */}
        <BentoCard className="col-span-12 md:col-span-4 row-span-1">
          <h3 className="font-semibold">Team Productivity</h3>
          <div className="h-2 w-full bg-slate-100 rounded-full mt-4"><div className="h-full w-[78%] bg-[#C7FF4A] rounded-full" /></div>
        </BentoCard>
      </div>
    </div>
  );
}