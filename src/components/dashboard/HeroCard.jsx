import { motion } from 'framer-motion';
import { Shield, Zap, Eye, Activity } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import { activityChartData } from '../../data/mockData';

export default function HeroCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative rounded-lg overflow-hidden border border-[rgba(255,20,147,0.3)] bg-[#0B1018]"
      style={{ boxShadow: '0 0 30px rgba(255,20,147,0.15), 0 0 80px rgba(255,20,147,0.05)' }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,20,147,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,20,147,0.5) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />

      {/* Glow orb */}
      <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,20,147,0.15) 0%, transparent 70%)' }}
      />

      <div className="relative p-5 md:p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
        {/* Left: Icon + Title */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-lg border border-[rgba(255,20,147,0.5)] bg-[rgba(255,20,147,0.1)] flex items-center justify-center"
              style={{ boxShadow: '0 0 20px rgba(255,20,147,0.3)' }}>
              <Shield size={32} className="text-[#FF1493]" style={{ filter: 'drop-shadow(0 0 8px #FF1493)' }} />
            </div>
            <motion.div
              className="absolute inset-0 rounded-lg border border-[#FF1493]"
              animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.08, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-orbitron text-[#FF1493] tracking-widest">SYSTEM ACTIVE</span>
              <span className="w-2 h-2 rounded-full bg-[#FF1493] animate-pulse" style={{ boxShadow: '0 0 6px #FF1493' }} />
            </div>
            <h1 className="font-orbitron font-black text-2xl md:text-3xl tracking-wider text-white"
              style={{ textShadow: '0 0 30px rgba(255,20,147,0.5)' }}>
              SENTINEL<span className="text-[#FF1493]">X</span> AI
            </h1>
            <p className="text-xs font-rajdhani text-gray-400 tracking-widest mt-0.5">
              ADVANCED INTELLIGENCE INVESTIGATION PLATFORM
            </p>
          </div>
        </div>

        {/* Center Metrics */}
        <div className="flex gap-4 md:gap-6 flex-wrap">
          {[
            { icon: Zap, label: 'Uptime', value: '99.8%' },
            { icon: Eye, label: 'Monitored', value: '2.4K' },
            { icon: Activity, label: 'Accuracy', value: '94.7%' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex flex-col items-center">
              <Icon size={14} className="text-[#FF1493] mb-1" />
              <span className="font-orbitron text-lg font-bold text-white">{value}</span>
              <span className="text-[10px] font-rajdhani text-gray-500 tracking-wider">{label}</span>
            </div>
          ))}
        </div>

        {/* Right: Mini Chart */}
        <div className="flex-1 min-w-[140px] h-16">
          <div className="text-[9px] font-orbitron text-gray-600 tracking-widest mb-1">24H ACTIVITY</div>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activityChartData}>
              <defs>
                <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF1493" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#FF1493" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Tooltip
                contentStyle={{ background: '#0B1018', border: '1px solid rgba(255,20,147,0.3)', fontSize: 10 }}
                itemStyle={{ color: '#FF1493' }}
              />
              <Area type="monotone" dataKey="complaints" stroke="#FF1493" strokeWidth={1.5} fill="url(#heroGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Scanline */}
      <motion.div
        className="absolute left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,20,147,0.6), transparent)' }}
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
      />
    </motion.div>
  );
}
