import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { motion } from "framer-motion";
import {
  ShieldAlert,
  User,
  Phone,
  Mail,
  CreditCard,
  Globe,
  MapPin,
  AlertTriangle,
} from "lucide-react";

export default function ComplaintDetails() {
  const { id } = useParams();

const [complaint, setComplaint] = useState(null);

useEffect(() => {
  api
    .get(`/complaints/${id}`)
    .then((res) => {
      setComplaint(res.data);
    })
    .catch((err) => {
      console.error(err);
    });
}, [id]);

if (!complaint) {
  return (
    <div className="flex items-center justify-center h-screen bg-[#05070A] text-white">
      Loading Complaint...
    </div>
  );
}

  return (
    <div className="flex-1 overflow-y-auto bg-[#05070A] p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <h1 className="text-3xl font-bold text-[#FF1493] mb-8">
          AI Investigation Report
        </h1>

        <div className="grid grid-cols-2 gap-6">

          {/* Complaint Details */}
          <div className="bg-[#0B1018] border border-pink-500/20 rounded-xl p-6">
            <h2 className="text-xl text-white mb-5">Complaint Details</h2>

            <div className="space-y-4 text-gray-300">

              <div className="flex items-center gap-3">
                <ShieldAlert className="text-pink-500" size={18}/>
                <span>Complaint ID : {complaint.complaintId}</span>
              </div>

              <div className="flex items-center gap-3">
                <User className="text-pink-500" size={18}/>
                <span>{complaint.victimName}</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-pink-500" size={18}/>
                <span>{complaint.phoneNumber}</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="text-pink-500" size={18}/>
                <span>{complaint.email}</span>
              </div>

              <div className="flex items-center gap-3">
                <CreditCard className="text-pink-500" size={18}/>
                <span>{complaint.fraudType}</span>
              </div>

              <div className="flex items-center gap-3">
                <Globe className="text-pink-500" size={18}/>
                <span>{complaint.ipAddress}</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="text-pink-500" size={18}/>
                <span>{complaint.geoLocation}</span>
              </div>

            </div>
          </div>

          {/* AI Analysis */}
          <div className="bg-[#0B1018] border border-pink-500/20 rounded-xl p-6">
            <h2 className="text-xl text-white mb-5">
              AI Investigation
            </h2>

            <div className="mb-6">
              <div className="text-sm text-gray-400">
                Risk Score
              </div>

              <div className="text-6xl font-bold text-pink-500">
                {complaint.severity}
              </div>
            </div>

            <div className="rounded-lg bg-[#111827] p-4 border border-pink-500/20">
              <h3 className="text-pink-500 mb-2">
                AI Summary
              </h3>

              <p className="text-gray-300 leading-7">
                {complaint.aiSummary || "Complaint is currently under AI investigation."}
              </p>
            </div>
          </div>

        </div>

        {/* Description */}

        <div className="mt-6 bg-[#0B1018] border border-pink-500/20 rounded-xl p-6">

          <h2 className="text-xl text-white mb-4">
            Incident Description
          </h2>

          <p className="text-gray-300 leading-8">
            {complaint.incidentDescription}
          </p>

        </div>

        {/* Correlation */}

        <div className="mt-6 bg-[#0B1018] border border-pink-500/20 rounded-xl p-6">

          <h2 className="text-xl text-white mb-5">
            AI Correlation Result
          </h2>

          <div className="space-y-3">
            {complaint.correlations && complaint.correlations.length > 0 ? (
              complaint.correlations.map((corr, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <AlertTriangle className="text-yellow-400" size={18} />
                  <span>Same {corr.type} (<span className="text-[#FF1493]">{corr.value}</span>) detected in </span>
                  <span className="text-pink-500 font-bold">
                    {corr.count} complaints
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No overlapping threat indicators detected for this case.</p>
            )}
          </div>

        </div>

        {/* Evidence image */}
        {complaint.evidenceImage && (
          <div className="mt-6 bg-[#0B1018] border border-pink-500/20 rounded-xl p-6">
            <h2 className="text-xl text-white mb-4">Uploaded Evidence Image</h2>
            <div className="flex justify-center bg-black/40 border border-white/10 rounded-lg p-4">
              <img 
                src={complaint.evidenceImage} 
                alt="Complaint Evidence" 
                className="max-h-[400px] object-contain rounded"
              />
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
}