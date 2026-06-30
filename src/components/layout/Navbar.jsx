import { motion } from 'framer-motion';
import { Bell, Shield, User, Wifi, ChevronDown, Search } from 'lucide-react';

export default function Navbar({ isCitizen = false }) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateStr = now.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="h-14 flex items-center justify-between px-4 md:px-6 border-b border-[rgba(255,20,147,0.15)] bg-[#0B1018] shrink-0 z-50 relative shadow-sm"
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-8 h-8 rounded border border-[rgba(255,20,147,0.4)] flex items-center justify-center">
            <Shield size={16} className="text-[#FF1493]" />
          </div>
        </div>
        <div>
          <span className="font-orbitron font-bold text-sm tracking-widest text-[#FF1493]">
            SENTINEL<span className="text-white">X</span>
          </span>
          <span className="ml-2 text-[10px] font-rajdhani text-gray-500 tracking-widest uppercase">
            {isCitizen ? "Public Reporting Portal" : "Case Management System"}
          </span>
        </div>
      </div>

      {/* Center Search - Only for Officers */}
      {!isCitizen && (
        <div className="hidden md:flex items-center gap-2 bg-[#05070A] border border-[rgba(255,20,147,0.2)] rounded px-3 py-1.5 w-72">
          <Search size={14} className="text-[#FF1493]" />
          <input
            placeholder="Search cases, logs, or reports..."
            className="bg-transparent text-[15px] font-sans text-gray-300 placeholder-gray-600 outline-none w-full"
          />
          <span className="text-[10px] text-gray-600 border border-gray-700 rounded px-1">⌘K</span>
        </div>
      )}

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Profile/Badge */}
        {!isCitizen ? (
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-7 h-7 rounded border border-[rgba(255,20,147,0.3)] bg-[rgba(255,20,147,0.05)] flex items-center justify-center">
              <User size={13} className="text-[#FF1493]" />
            </div>
            <div className="hidden md:block">
              <div className="text-[11px] font-orbitron text-gray-300">OFFICER</div>
              <div className="text-[9px] font-rajdhani text-[#FF1493]">CYBER UNIT</div>
            </div>
            <ChevronDown size={12} className="text-gray-500" />
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-orbitron bg-pink-500/10 text-[#FF1493] border border-pink-500/20 rounded px-2.5 py-1 font-bold">
              PUBLIC ACCESS
            </span>
          </div>
        )}
      </div>
    </motion.nav>
  );
}

