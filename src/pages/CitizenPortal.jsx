import api from "../services/api";
import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/layout/Navbar";

export default function CitizenPortal() {
  const [submitted, setSubmitted] = useState(false);

const [form, setForm] = useState({
  victimName: "",
  phoneNumber: "",
  email: "",
  incidentDescription: "",
  evidenceImage: "",
});

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm(prev => ({ ...prev, evidenceImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const [complaintId, setComplaintId] = useState("");
    const submitComplaint = async () => {
  try {
    const response = await api.post(
  "/complaints",
  {
    victimName: form.victimName,
    phoneNumber: form.phoneNumber,
    email: form.email,

    bankAccount: "",
    upiId: "",
    ipAddress: "",
    geoLocation: "",

    incidentDescription: form.incidentDescription,

    fraudType: "Cyber Crime",
    status: "Pending",
    severity: "Medium",
    evidenceImage: form.evidenceImage,
  }
);

setComplaintId(response.data.complaintId);

setSubmitted(true);

  }catch (err) {
  console.error("Full Error:", err);
  console.log("Response:", err.response);
  console.log("Data:", err.response?.data);

  alert(JSON.stringify(err.response?.data || err.message, null, 2));
}
};

  return (
    <div className="min-h-screen bg-[#05070A] text-gray-200">
      <Navbar isCitizen={true} />

      <div className="flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-4xl bg-[#0B1018] border border-[rgba(255,20,147,0.2)] rounded-xl p-8"
          style={{ boxShadow: "0 0 25px rgba(255,20,147,0.08)" }}
        >
          <h1 className="font-orbitron text-3xl text-[#FF1493] tracking-wider">
            CYBERCRIME COMPLAINT PORTAL
          </h1>

          <p className="mt-2 text-gray-500 font-sans">
            Submit your cybercrime report. The complaint will be securely
            forwarded to the Cybercrime Investigation Unit.
          </p>

          {/* User Details */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">

            <input
  type="text"
  placeholder="Full Name"
  value={form.victimName}
  onChange={(e) =>
    setForm({ ...form, victimName: e.target.value })
  }
  className="bg-[#05070A] border border-[rgba(255,20,147,0.25)] rounded-lg p-3 outline-none text-white"
/>

            <input
  type="text"
  placeholder="Phone Number"
  value={form.phoneNumber}
  onChange={(e) =>
    setForm({ ...form, phoneNumber: e.target.value })
  }
  className="bg-[#05070A] border border-[rgba(255,20,147,0.25)] rounded-lg p-3 outline-none text-white"
/>

            <input
  type="email"
  placeholder="Email Address"
  value={form.email}
  onChange={(e) =>
    setForm({ ...form, email: e.target.value })
  }
  className="md:col-span-2 bg-[#05070A] border border-[rgba(255,20,147,0.25)] rounded-lg p-3 outline-none text-white"
/>

          </div>

          {/* Complaint */}

          <div className="mt-8">
            <label className="block mb-2 text-sm font-orbitron text-[#FF1493]">
              ENTER YOUR REPORT
            </label>

            <textarea
  rows={10}
  placeholder="Enter your report here..."
  value={form.incidentDescription}
  onChange={(e) =>
    setForm({
      ...form,
      incidentDescription: e.target.value,
    })
  }
  className="w-full bg-[#05070A] border border-[rgba(255,20,147,0.25)] rounded-lg p-4 outline-none text-white"
/>
          </div>

          {/* Upload */}

          <div className="mt-6">
            <label className="block mb-2 text-sm font-orbitron text-[#FF1493]">
              UPLOAD EVIDENCE
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full bg-[#05070A] border border-[rgba(255,20,147,0.25)] rounded-lg p-3 file:bg-[#FF1493] file:text-white file:border-0 file:px-4 file:py-2 file:rounded file:cursor-pointer text-gray-400"
            />
          </div>

          {/* Submit */}

          <div className="mt-8 flex justify-end">
            <button
              onClick={submitComplaint}
              className="px-8 py-3 rounded-lg font-orbitron tracking-wider bg-[#FF1493] text-white hover:scale-105 transition-all"
              style={{
                boxShadow: "0 0 20px rgba(255,20,147,0.35)",
              }}
            >
              SUBMIT COMPLAINT
            </button>
          </div>
        </motion.div>
      </div>

      {/* Success Popup */}

      {submitted && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-[500px] bg-[#0B1018] border border-[rgba(255,20,147,0.3)] rounded-xl p-8 text-center"
            style={{
              boxShadow: "0 0 35px rgba(255,20,147,0.25)",
            }}
          >
            <div className="text-6xl text-[#FF1493] mb-4">
              ✓
            </div>

            <h2 className="text-3xl font-orbitron text-[#FF1493]">
              Complaint Submitted Successfully
            </h2>

            <p className="mt-5 text-gray-400">
              Complaint ID
            </p>

            <div className="text-2xl font-orbitron text-white mt-2">
              {complaintId}
            </div>

            <p className="mt-5 text-gray-400">
              Your complaint has been securely received and
              forwarded for officer review and case assignment.
            </p>

            <button
              onClick={() => setSubmitted(false)}
              className="mt-8 px-8 py-3 rounded-lg bg-[#FF1493] text-white font-orbitron hover:scale-105 transition-all"
            >
              CLOSE
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}