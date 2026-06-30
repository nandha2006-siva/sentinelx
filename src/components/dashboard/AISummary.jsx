import { motion } from 'framer-motion';
import { Brain, CheckCircle2, Layers } from 'lucide-react';
import { aiSummary } from '../../data/mockData';

export default function AISummary() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55 }}
      className="bg-[#0B1018] border border-[rgba(255,20,147,0.2)] rounded-lg p-4 overflow-hidden relative"
    >
      {/* BG glow */}
      <div className="absolute top-0 left-0 w-32 h-32 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,20,147,0.06) 0%, transparent 70%)' }} />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Brain size={15} className="text-[#FF1493]" style={{ filter: 'drop-shadow(0 0 6px #FF1493)' }} />
          <span className="font-orbitron text-xs font-bold text-white tracking-wider">AI INVESTIGATION SUMMARY</span>
        </div>
        <motion.div
          className="flex items-center gap-1.5 text-[10px] font-orbitron text-[#FF1493] bg-[rgba(255,20,147,0.1)] border border-[rgba(255,20,147,0.25)] rounded px-2 py-1"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF1493] animate-pulse" />
          PROCESSING
        </motion.div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: 'Accuracy', value: `${aiSummary.accuracy}%`, icon: CheckCircle2 },
          { label: 'Cases Analyzed', value: aiSummary.casesAnalyzed, icon: Layers },
          { label: 'Patterns Found', value: aiSummary.patternsDetected, icon: Brain },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-[rgba(255,20,147,0.05)] border border-[rgba(255,20,147,0.12)] rounded p-3 text-center">
            <Icon size={13} className="text-[#FF1493] mx-auto mb-1" />
            <div className="font-orbitron text-lg font-bold text-white">{value}</div>
            <div className="text-[10px] font-rajdhani text-gray-600">{label}</div>
          </div>
        ))}
      </div>

      {/* Predictions */}
      <div className="space-y-2">
        <div className="text-[10px] font-orbitron text-gray-600 tracking-widest mb-3">AI PREDICTIONS & INSIGHTS</div>
        {aiSummary.predictions.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 + 0.7 }}
            className="flex items-center gap-3 bg-[rgba(255,20,147,0.04)] border border-[rgba(255,20,147,0.1)] rounded p-2.5"
          >
            <div className="shrink-0 w-7 h-7 rounded border border-[rgba(255,20,147,0.3)] bg-[rgba(255,20,147,0.1)] flex items-center justify-center">
              <span className="font-orbitron text-[11px] text-[#FF1493] font-bold">{p.confidence}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-rajdhani text-gray-300 leading-tight">{p.label}</p>
            </div>
            <div className="shrink-0 w-16">
              <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, #CC0070, #FF1493)` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${p.confidence}%` }}
                  transition={{ delay: i * 0.1 + 0.9, duration: 0.7 }}
                />
              </div>
              <div className="text-right text-[9px] font-orbitron text-[#FF1493] mt-0.5">{p.confidence}%</div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
