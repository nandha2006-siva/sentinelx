import { motion } from 'framer-motion';
import { Server, Bot, Gauge, BellRing, CheckCircle, AlertCircle, Info, XCircle } from 'lucide-react';
import { systemModules, recentAlerts } from '../../data/mockData';
import { useState, useEffect } from 'react';

const alertIconMap = {
  critical: { icon: XCircle, color: 'text-red-400', bg: 'border-red-500/20 bg-red-500/5' },
  warning: { icon: AlertCircle, color: 'text-yellow-400', bg: 'border-yellow-500/20 bg-yellow-500/5' },
  info: { icon: Info, color: 'text-blue-400', bg: 'border-blue-500/20 bg-blue-500/5' },
  success: { icon: CheckCircle, color: 'text-green-400', bg: 'border-green-500/20 bg-green-500/5' },
};

function RiskMeter({ value = 78 }) {
  const radius = 46;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (value / 100) * circ * 0.75;

  return (
    <div className="relative flex items-center justify-center">
      <svg width="120" height="90" viewBox="0 0 120 90">
        {/* Track */}
        <circle
          cx="60" cy="70" r={radius}
          fill="none"
          stroke="rgba(255,20,147,0.1)"
          strokeWidth="6"
          strokeDasharray={`${circ * 0.75} ${circ * 0.25}`}
          strokeDashoffset={circ * 0.125}
          strokeLinecap="round"
          transform="rotate(135 60 70)"
        />
        {/* Value */}
        <motion.circle
          cx="60" cy="70" r={radius}
          fill="none"
          stroke="#FF1493"
          strokeWidth="6"
          strokeDasharray={`${circ * 0.75} ${circ * 0.25}`}
          strokeDashoffset={circ * 0.125 + offset}
          strokeLinecap="round"
          transform="rotate(135 60 70)"
          initial={{ strokeDashoffset: circ * 0.125 + circ * 0.75 }}
          animate={{ strokeDashoffset: circ * 0.125 + offset }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
          style={{ filter: 'drop-shadow(0 0 4px #FF1493)' }}
        />
        <text x="60" y="68" textAnchor="middle" fill="#FF1493" fontSize="18" fontFamily="Orbitron" fontWeight="900">{value}</text>
        <text x="60" y="80" textAnchor="middle" fill="#6b7280" fontSize="8" fontFamily="Orbitron">RISK</text>
      </svg>
    </div>
  );
}

export default function RightPanel() {
  const [aiLoad, setAiLoad] = useState(67);

  useEffect(() => {
    const t = setInterval(() => {
      setAiLoad(v => {
        const next = v + (Math.random() - 0.5) * 8;
        return Math.max(40, Math.min(98, Math.round(next)));
      });
    }, 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <motion.aside
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-64 xl:w-72 shrink-0 flex flex-col gap-3 overflow-y-auto p-3 border-l border-[rgba(255,20,147,0.15)] bg-[#05070A]"
    >
      {/* System Status */}
      <div className="bg-[#0B1018] border border-[rgba(255,20,147,0.2)] rounded-lg p-3">
        <div className="flex items-center gap-2 mb-3">
          <Server size={13} className="text-[#FF1493]" />
          <span className="font-orbitron text-[11px] font-bold text-white tracking-wider">SYSTEM STATUS</span>
        </div>
        <div className="space-y-2">
          {systemModules.map((mod, i) => (
            <motion.div
              key={mod.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.08 + 0.4 }}
              className="flex items-center justify-between py-1.5 border-b border-[rgba(255,20,147,0.06)] last:border-0"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${mod.status === 'ONLINE' ? 'bg-[#FF1493]' : 'bg-yellow-400'}`}
                  style={mod.status === 'ONLINE' ? { boxShadow: '0 0 6px #FF1493', animation: 'pulse 2s infinite' } : {}}
                />
                <span className="text-[10px] font-orbitron text-gray-400">{mod.name}</span>
              </div>
              <div className="text-right">
                <div className={`text-[9px] font-orbitron ${mod.status === 'ONLINE' ? 'text-[#FF1493]' : 'text-yellow-400'}`}>
                  {mod.status}
                </div>
                <div className="text-[9px] font-rajdhani text-gray-600">{mod.uptime}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Status */}
      <div className="bg-[#0B1018] border border-[rgba(255,20,147,0.2)] rounded-lg p-3">
        <div className="flex items-center gap-2 mb-3">
          <Bot size={13} className="text-[#FF1493]" />
          <span className="font-orbitron text-[11px] font-bold text-white tracking-wider">AI STATUS</span>
        </div>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {[
            { label: 'Model', value: 'v4.2.1' },
            { label: 'Mode', value: 'AUTO' },
            { label: 'Queue', value: '12 tasks' },
            { label: 'Latency', value: '84ms' },
          ].map(({ label, value }) => (
            <div key={label} className="bg-[rgba(255,20,147,0.05)] rounded p-2 text-center">
              <div className="text-[11px] font-orbitron text-white font-bold">{value}</div>
              <div className="text-[9px] font-rajdhani text-gray-600">{label}</div>
            </div>
          ))}
        </div>
        <div>
          <div className="flex justify-between text-[10px] font-rajdhani mb-1">
            <span className="text-gray-500">Neural Load</span>
            <motion.span
              key={aiLoad}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[#FF1493] font-semibold"
            >
              {aiLoad}%
            </motion.span>
          </div>
          <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #CC0070, #FF1493)' }}
              animate={{ width: `${aiLoad}%` }}
              transition={{ duration: 0.8 }}
            />
          </div>
        </div>
      </div>

      {/* Risk Meter */}
      <div className="bg-[#0B1018] border border-[rgba(255,20,147,0.2)] rounded-lg p-3">
        <div className="flex items-center gap-2 mb-2">
          <Gauge size={13} className="text-[#FF1493]" />
          <span className="font-orbitron text-[11px] font-bold text-white tracking-wider">RISK METER</span>
        </div>
        <RiskMeter value={78} />
        <div className="flex justify-between text-[9px] font-orbitron text-gray-600 mt-1 px-2">
          <span className="text-green-500">LOW</span>
          <span className="text-yellow-500">MED</span>
          <span className="text-red-500">HIGH</span>
        </div>
        <div className="mt-2 text-center">
          <span className="text-[10px] font-rajdhani text-gray-500">System operating at </span>
          <span className="text-[10px] font-orbitron text-red-400">HIGH RISK</span>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-[#0B1018] border border-[rgba(255,20,147,0.2)] rounded-lg p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <BellRing size={13} className="text-[#FF1493]" />
            <span className="font-orbitron text-[11px] font-bold text-white tracking-wider">RECENT ALERTS</span>
          </div>
          <span className="text-[10px] font-orbitron text-[#FF1493] bg-[rgba(255,20,147,0.15)] border border-[rgba(255,20,147,0.3)] rounded px-1.5 py-0.5">
            {recentAlerts.length}
          </span>
        </div>
        <div className="space-y-2">
          {recentAlerts.map((alert, i) => {
            const cfg = alertIconMap[alert.type];
            const Icon = cfg.icon;
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 + 0.5 }}
                className={`flex items-start gap-2 p-2 rounded border text-[10px] ${cfg.bg}`}
              >
                <Icon size={11} className={`${cfg.color} mt-0.5 shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className="font-rajdhani text-gray-300 leading-tight text-[11px]">{alert.message}</p>
                  <span className="font-orbitron text-gray-600 text-[9px]">{alert.time}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.aside>
  );
}
