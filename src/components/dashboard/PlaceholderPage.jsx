import { motion } from 'framer-motion';
import { Construction } from 'lucide-react';

export default function PlaceholderPage({ title }) {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="w-16 h-16 rounded-lg border border-[rgba(255,20,147,0.3)] bg-[rgba(255,20,147,0.08)] flex items-center justify-center mx-auto mb-4"
          style={{ boxShadow: '0 0 20px rgba(255,20,147,0.2)' }}>
          <Construction size={28} className="text-[#FF1493]" />
        </div>
        <h2 className="font-orbitron text-lg font-bold text-white mb-2">{title.toUpperCase()}</h2>
        <p className="text-sm font-rajdhani text-gray-500 tracking-wide">MODULE INITIALIZING — COMING ONLINE SOON</p>
        <div className="mt-4 flex justify-center">
          <motion.div
            className="h-0.5 bg-gradient-to-r from-transparent via-[#FF1493] to-transparent"
            animate={{ width: ['0%', '100%', '0%'] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ width: 200 }}
          />
        </div>
      </motion.div>
    </div>
  );
}
