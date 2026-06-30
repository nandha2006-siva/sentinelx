import { useState, useEffect } from 'react';
import StatsCards from './StatsCards';
import ComplaintsTable from './ComplaintsTable';
import api from '../../services/api';

export default function Dashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = () => {
      api.get("/complaints")
        .then((res) => {
          setComplaints(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching complaints:", err);
          setLoading(false);
        });
    };

    fetchComplaints();
    const interval = setInterval(fetchComplaints, 5000);
    return () => clearInterval(interval);
  }, []);

  const totalReports = complaints.length;
  const pendingCases = complaints.filter(c => c.status === 'Pending').length;
  const solvedCases = complaints.filter(c => c.status === 'Resolved').length;
  const highPriorityCases = complaints.filter(c => c.severity === 'High' || c.severity === 'Critical').length;

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-[#05070A] min-h-screen">
      {/* Title Bar */}
      <div className="flex items-center justify-between border-b border-[rgba(255,20,147,0.15)] pb-6">
        <div>
          <h1 className="text-[32px] font-bold font-orbitron text-white tracking-wider">
            Officer Dashboard
          </h1>
          <p className="text-[15px] font-sans text-gray-500 mt-1">
            Real-time cybercrime case management and incident log
          </p>
        </div>
        <div className="text-right">
          <span className="text-[13px] font-orbitron bg-[rgba(255,20,147,0.15)] text-[#FF1493] border border-[rgba(255,20,147,0.3)] rounded px-3 py-1 font-bold">
            SECURE ACCESS
          </span>
        </div>
      </div>

      {/* Summary Cards */}
      <StatsCards
        totalReports={totalReports}
        pendingCases={pendingCases}
        solvedCases={solvedCases}
        highPriorityCases={highPriorityCases}
      />

      {/* Table Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[22px] font-bold font-orbitron text-white tracking-wider">
            Complaints Database Log
          </h2>
          <span className="text-gray-500 text-[15px]">
            Showing {totalReports} entries
          </span>
        </div>
        <ComplaintsTable complaintsData={complaints} />
      </div>
    </div>
  );
}

