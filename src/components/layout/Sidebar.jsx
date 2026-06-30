import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, MessageSquareWarning, Network, FlaskConical,
  FileBarChart2, Settings, ChevronRight, Menu, X
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
  { id: 'complaints', label: 'Complaint Analysis', icon: MessageSquareWarning, badge: '28' },
  { id: 'network', label: 'Criminal Network', icon: Network, badge: '5' },
  {
  id: 'chatbot',
  label: 'AI CHATBOT',
  icon: FlaskConical,
  badge: null,
},
  { id: 'settings', label: 'Settings', icon: Settings, badge: null },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Toggle */}
      <div className="flex justify-end p-3 border-b border-[rgba(255,20,147,0.15)]">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden md:flex w-7 h-7 items-center justify-center rounded border border-[rgba(255,20,147,0.2)] text-gray-500 hover:text-[#FF1493] hover:border-[rgba(255,20,147,0.5)] transition-all"
        >
          {collapsed ? <ChevronRight size={13} /> : <Menu size={13} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {!collapsed && (
          <div className="text-[12px] font-orbitron font-bold text-gray-400 tracking-widest px-2 pb-2 pt-1">NAVIGATION</div>
        )}
        {navItems.map((item, i) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 + 0.2 }}
              onClick={() => { setActiveTab(item.id); setMobileOpen(false); }}
              className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded text-left transition-all duration-200 group ${
                isActive
                  ? 'bg-[rgba(255,20,147,0.12)] border border-[rgba(255,20,147,0.35)]'
                  : 'hover:bg-[rgba(255,20,147,0.06)] border border-transparent hover:border-[rgba(255,20,147,0.15)]'
              }`}
              style={isActive ? { boxShadow: '0 0 12px rgba(255,20,147,0.2)' } : {}}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-[#FF1493] rounded-r"
                  style={{ boxShadow: '0 0 8px #FF1493' }} />
              )}
              <Icon
                size={16}
                className={`shrink-0 transition-colors ${isActive ? 'text-[#FF1493]' : 'text-gray-400 group-hover:text-pink-400'}`}
                style={isActive ? { filter: 'drop-shadow(0 0 6px #FF1493)' } : {}}
              />
              {!collapsed && (
                <>
                  <span className={`text-[15px] font-rajdhani font-bold tracking-wide flex-1 ${
                    isActive ? 'text-white' : 'text-gray-300 group-hover:text-pink-400'
                  }`}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="text-[9px] font-orbitron bg-[rgba(255,20,147,0.2)] text-[#FF1493] border border-[rgba(255,20,147,0.3)] rounded px-1.5 py-0.5">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </motion.button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="md:hidden fixed top-3.5 left-4 z-50 text-[#FF1493]"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 bg-black/70 z-40"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: -240 }}
            animate={{ x: 0 }}
            exit={{ x: -240 }}
            transition={{ type: 'spring', damping: 25 }}
            className="md:hidden fixed left-0 top-14 bottom-0 w-60 bg-[#0B1018] border-r border-[rgba(255,20,147,0.2)] z-40 overflow-y-auto"
          >
            <SidebarContent />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 56 : 220 }}
        transition={{ duration: 0.25 }}
        className="hidden md:flex flex-col bg-[#0B1018] border-r border-[rgba(255,20,147,0.2)] shrink-0 overflow-hidden relative"
      >
        <SidebarContent />
      </motion.aside>
    </>
  );
}
