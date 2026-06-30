import { useEffect, useState } from "react";
import api from "../services/api";
import { motion } from "framer-motion";

export default function ComplaintAnalysis() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    try {
      const res = await api.get("/complaints");
      setComplaints(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6">

      <div className="bg-[#0B1018] border border-pink-500/20 rounded-xl p-6">

        <h1 className="text-2xl font-bold text-[#FF1493] mb-1">
          Complaint Analysis
        </h1>

        <p className="text-gray-500 mb-6">
          Live complaints received from the Citizen Portal
        </p>

        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : complaints.length === 0 ? (
          <p className="text-gray-500">
            No complaints have been submitted.
          </p>
        ) : (
          <div className="overflow-auto">

            <table className="w-full text-left">

              <thead className="border-b border-pink-500/20">

                <tr>

                  <th className="py-3 text-pink-500">Complaint ID</th>

                  <th className="py-3 text-pink-500">Victim</th>

                  <th className="py-3 text-pink-500">Phone</th>

                  <th className="py-3 text-pink-500">Fraud Type</th>

                  <th className="py-3 text-pink-500">Severity</th>

                  <th className="py-3 text-pink-500">Status</th>

                </tr>

              </thead>

              <tbody>

                {complaints.map((item, index) => (

                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-white/5 hover:bg-white/5"
                  >

                    <td className="py-4">
                      {item.complaintId}
                    </td>

                    <td>{item.victimName}</td>

                    <td>{item.phoneNumber}</td>

                    <td>{item.fraudType}</td>

                    <td>

                      <span
                        className={`px-3 py-1 rounded-full text-sm
                        ${
                          item.severity === "Critical"
                            ? "bg-red-500/20 text-red-400"
                            : item.severity === "High"
                            ? "bg-orange-500/20 text-orange-400"
                            : item.severity === "Medium"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-green-500/20 text-green-400"
                        }`}
                      >
                        {item.severity}
                      </span>

                    </td>

                    <td>{item.status}</td>

                  </motion.tr>

                ))}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}