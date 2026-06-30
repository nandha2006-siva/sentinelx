import { useNavigate } from "react-router-dom";
import { Search } from 'lucide-react';
import { useState } from 'react';

const getStatusBadge = (status) => {
  switch (status) {
    case 'Pending':
    case 'Under Review':
      return { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/30' };
    case 'Investigating':
    case 'Assigned':
      return { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30' };
    case 'Resolved':
      return { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/30' };
    case 'Escalated':
      return { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30' };
    default:
      return { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/30' };
  }
};

const getSeverityBadge = (severity) => {
  switch (severity) {
    case 'Critical':
      return { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30' };
    case 'High':
      return { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/30' };
    case 'Medium':
      return { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/30' };
    case 'Low':
      return { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/30' };
    default:
      return { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/30' };
  }
};

export default function ComplaintsTable({ complaintsData = [] }) {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");

  const filteredData = complaintsData.filter((item) => {
    const matchesSearch =
      item.complaintId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.victimName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.fraudType?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    const matchesSeverity =
      severityFilter === "All" || item.severity === severityFilter;

    return matchesSearch && matchesStatus && matchesSeverity;
  });

  return (
    <div className="bg-[#0B1018] border border-[rgba(255,20,147,0.15)] rounded-lg shadow-md overflow-hidden space-y-6 p-6">
      {/* Search & Filters Row */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
        {/* Search */}
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search by ID, victim name, or fraud type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#05070A] border border-[rgba(255,20,147,0.2)] rounded-lg pl-10 pr-4 py-2.5 text-[15px] font-sans text-white placeholder-gray-500 focus:outline-none focus:border-[#FF1493] transition-colors"
          />
        </div>

        {/* Status Filter */}
        <div className="w-full md:w-48">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-[#05070A] border border-[rgba(255,20,147,0.2)] rounded-lg px-3 py-2.5 text-[15px] font-sans text-gray-300 focus:outline-none focus:border-[#FF1493] cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Investigating">Investigating</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        {/* Severity Filter */}
        <div className="w-full md:w-48">
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="w-full bg-[#05070A] border border-[rgba(255,20,147,0.2)] rounded-lg px-3 py-2.5 text-[15px] font-sans text-gray-300 focus:outline-none focus:border-[#FF1493] cursor-pointer"
          >
            <option value="All">All Severities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[rgba(255,20,147,0.15)] bg-[#0C121D]">
              <th className="text-left px-6 py-4.5 text-[15px] font-orbitron font-bold text-gray-400 tracking-wider">Complaint ID</th>
              <th className="text-left px-6 py-4.5 text-[15px] font-orbitron font-bold text-gray-400 tracking-wider">Victim Name</th>
              <th className="text-left px-6 py-4.5 text-[15px] font-orbitron font-bold text-gray-400 tracking-wider">Fraud Type</th>
              <th className="text-left px-6 py-4.5 text-[15px] font-orbitron font-bold text-gray-400 tracking-wider">Severity</th>
              <th className="text-left px-6 py-4.5 text-[15px] font-orbitron font-bold text-gray-400 tracking-wider">Status</th>
              <th className="text-left px-6 py-4.5 text-[15px] font-orbitron font-bold text-gray-400 tracking-wider">Date</th>
              <th className="px-6 py-4.5 text-[15px] font-orbitron font-bold text-gray-400 tracking-wider text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((row) => {
                const statusBadge = getStatusBadge(row.status);
                const severityBadge = getSeverityBadge(row.severity);
                return (
                  <tr
                    key={row.id}
                    onClick={() => navigate(`/complaint/${row.id}`)}
                    className="border-b border-[rgba(255,20,147,0.06)] hover:bg-[rgba(255,20,147,0.03)] transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-5 text-[15px] font-semibold text-[#FF1493] font-orbitron">
                      {row.complaintId}
                    </td>
                    <td className="px-6 py-5 text-[15px] font-semibold text-white">
                      {row.victimName}
                    </td>
                    <td className="px-6 py-5 text-[15px] text-gray-300">
                      {row.fraudType}
                    </td>
                    <td className="px-6 py-5 text-[15px]">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded text-[13px] font-semibold border ${severityBadge.bg} ${severityBadge.text} ${severityBadge.border}`}>
                        {row.severity}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-[15px]">
                      <span className={`inline-flex items-center px-3 py-1.5 rounded text-[13px] font-semibold border ${statusBadge.bg} ${statusBadge.text} ${statusBadge.border}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-[15px] text-gray-400">
                      {new Date(row.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-5 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/complaint/${row.id}`);
                        }}
                        className="text-[15px] font-semibold text-white bg-[#FF1493] hover:bg-[#CC0070] transition-colors px-4 py-2 rounded shadow-sm"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" className="px-6 py-10 text-center text-gray-500 text-[15px]">
                  No complaints found matching the current search/filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

