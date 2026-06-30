import { motion } from 'framer-motion';
import { Flame, AlertOctagon } from 'lucide-react';
import { threatData } from '../../data/mockData';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';

const radarData = [
  { subject: 'Fraud', value: 85 },
  { subject: 'Network', value: 72 },
  { subject: 'Data', value: 64 },
  { subject: 'Insider', value: 41 },
  { subject: 'Phishing', value: 78 },
  { subject: 'Malware', value: 55 },
];

export default function ThreatLevel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="bg-[#0B1018] border border-[rgba(255,20,147,0.25)] rounded-lg p-4 overflow-hidden relative"
      style={{ boxShadow: '0 0 20px rgba(255,20,147,0.1)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Flame size={15} className="text-[#FF1493]" style={{ filter: 'drop-shadow(0 0 6px #FF1493)' }} />
          <span className="font-orbitron text-xs font-bold text-white tracking-wider">THREAT LEVEL</span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded border border-red-500/30 bg-red-500/10">
          <AlertOctagon size={11} className="text-red-400" />
          <span className="text-[10px] font-orbitron text-red-400">{threatData.level}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 items-center">
        {/* Radar Chart */}
        <div className="h-36">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,20,147,0.15)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 9, fontFamily: 'Orbitron' }} />
              <Radar dataKey="value" stroke="#FF1493" fill="#FF1493" fillOpacity={0.15} strokeWidth={1.5} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Indicators */}
        <div className="space-y-2.5">
          {threatData.indicators.map((ind, i) => (
            <div key={ind.label}>
              <div className="flex justify-between text-[10px] font-rajdhani mb-1">
                <span className="text-gray-400">{ind.label}</span>
                <span className="text-[#FF1493] font-semibold">{ind.value}%</span>
              </div>
              <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #CC0070, #FF1493)' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${ind.value}%` }}
                  transition={{ delay: i * 0.1 + 0.8, duration: 0.8 }}
                />
              </div>
            </div>
          ))}

          {/* Score */}
          <div className="mt-3 p-2.5 bg-[rgba(255,20,147,0.08)] border border-[rgba(255,20,147,0.2)] rounded text-center">
            <div className="font-orbitron text-2xl font-black text-[#FF1493]"
              style={{ textShadow: '0 0 15px rgba(255,20,147,0.6)' }}>
              {threatData.score}
            </div>
            <div className="text-[9px] font-orbitron text-gray-600 tracking-widest">COMPOSITE RISK SCORE</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
