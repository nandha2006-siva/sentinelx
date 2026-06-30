import { FileText, Clock, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function StatsCards({ totalReports = 0, pendingCases = 0, solvedCases = 0, highPriorityCases = 0 }) {
  const cards = [
    {
      title: "Total Reports",
      value: totalReports,
      icon: FileText,
      iconColor: "text-[#FF1493]",
      borderColor: "border-[rgba(255,20,147,0.15)] hover:border-[#FF1493]/30",
    },
    {
      title: "Pending Cases",
      value: pendingCases,
      icon: Clock,
      iconColor: "text-orange-400",
      borderColor: "border-orange-500/10 hover:border-orange-500/30",
    },
    {
      title: "Solved Cases",
      value: solvedCases,
      icon: CheckCircle2,
      iconColor: "text-green-400",
      borderColor: "border-green-500/10 hover:border-green-500/30",
    },
    {
      title: "High Priority Cases",
      value: highPriorityCases,
      icon: ShieldAlert,
      iconColor: "text-red-400",
      borderColor: "border-red-500/10 hover:border-red-500/30",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div
            key={i}
            className={`bg-[#0B1018] border ${card.borderColor} rounded-lg p-5 shadow-sm transition-all duration-200 flex flex-col justify-between h-36`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[17px] font-semibold text-gray-400 uppercase tracking-wider">{card.title}</span>
              <Icon size={22} className={card.iconColor} />
            </div>
            <div>
              <div className="text-[36px] font-bold text-white font-orbitron leading-none mt-2">
                {card.value}
              </div>
              <div className="text-[13px] text-gray-500 mt-2">
                Updated just now
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}