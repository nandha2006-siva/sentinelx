import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Settings,
  ShieldAlert,
  Bell,
  Hourglass,
  Eye,
  EyeOff,
  Key,
  Save,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import api from "../services/api";

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // System Configurations
  const [riskThreshold, setRiskThreshold] = useState(75);
  const [enableNotifications, setEnableNotifications] = useState(true);
  const [scanInterval, setScanInterval] = useState(60);

  // API Keys
  const [openaiKey, setOpenaiKey] = useState("");
  const [geminiKey, setGeminiKey] = useState("");
  const [vtKey, setVtKey] = useState("");

  // Visibility toggles
  const [showOpenai, setShowOpenai] = useState(false);
  const [showGemini, setShowGemini] = useState(false);
  const [showVt, setShowVt] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await api.get("/settings");
      setRiskThreshold(res.data.riskThreshold);
      setEnableNotifications(res.data.enableNotifications);
      setScanInterval(res.data.scanInterval);
      
      const keys = res.data.apiKeys || {};
      setOpenaiKey(keys.openai || "");
      setGeminiKey(keys.gemini || "");
      setVtKey(keys.virus_total || "");
    } catch (err) {
      console.error("Failed to load settings:", err);
      setError("Failed to load configuration. Please verify backend service is active.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setError("");

    const keysToSend = {};
    
    // Only send the key if it has been updated and is not the default masked key
    if (openaiKey && openaiKey !== "sk-proj-****************" && !openaiKey.includes("*****")) {
      keysToSend.openai = openaiKey;
    }
    if (geminiKey && geminiKey !== "AIzaSy****************" && !geminiKey.includes("*****")) {
      keysToSend.gemini = geminiKey;
    }
    if (vtKey && vtKey !== "vt-key-**********" && !vtKey.includes("*****")) {
      keysToSend.virus_total = vtKey;
    }

    const payload = {
      riskThreshold: parseInt(riskThreshold, 10),
      enableNotifications,
      scanInterval: parseInt(scanInterval, 10),
    };

    if (Object.keys(keysToSend).length > 0) {
      payload.apiKeys = keysToSend;
    }


    try {
      const res = await api.put("/settings", payload);
      setRiskThreshold(res.data.riskThreshold);
      setEnableNotifications(res.data.enableNotifications);
      setScanInterval(res.data.scanInterval);
      
      const keys = res.data.apiKeys || {};
      setOpenaiKey(keys.openai || "");
      setVtKey(keys.virus_total || "");
      
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      console.error("Failed to save settings:", err);
      setError("Failed to save configuration. Please check backend server status.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#05070A]">
        <div className="text-center">
          <RefreshCw className="animate-spin text-[#FF1493] mx-auto mb-4" size={32} />
          <p className="font-rajdhani text-gray-400 tracking-wider">RETRIEVING SYSTEM CONFIGURATIONS...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[#05070A] p-8 font-rajdhani">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto space-y-6"
      >
        {/* Header */}
        <div className="border-b border-pink-500/20 pb-5">
          <div className="flex items-center gap-3">
            <Settings className="text-[#FF1493]" size={28} />
            <h1 className="text-3xl font-bold font-orbitron text-white tracking-wide">
              SYSTEM SETTINGS
            </h1>
          </div>
          <p className="text-gray-400 mt-2 text-[15px]">
            Configure investigation thresholds, alert preferences, and AI endpoints.
          </p>
        </div>

        {/* Feedback Banners */}
        <AnimatePresence mode="wait">
          {success && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 rounded-lg p-4 flex items-center gap-3"
            >
              <CheckCircle2 size={20} className="shrink-0" />
              <div>
                <span className="font-bold">Success:</span> System configurations updated. Restarting relevant listener hooks.
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-rose-950/40 border border-rose-500/30 text-rose-400 rounded-lg p-4 flex items-center gap-3"
            >
              <AlertCircle size={20} className="shrink-0" />
              <div>
                <span className="font-bold">Configuration Error:</span> {error}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSave} className="space-y-6">
          
          {/* Card 1: Core Analysis Parameters */}
          <div className="bg-[#0B1018] border border-pink-500/10 rounded-xl p-6 relative overflow-hidden group hover:border-pink-500/25 transition-all">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#FF1493]" />
            
            <h2 className="text-xl font-orbitron font-bold text-white mb-6 flex items-center gap-2">
              <ShieldAlert size={18} className="text-[#FF1493]" />
              INVESTIGATION PARAMETERS
            </h2>

            <div className="space-y-6">
              {/* Risk Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-gray-300 font-bold tracking-wide">
                    Threat Score Risk Threshold
                  </label>
                  <span className="text-[#FF1493] font-orbitron font-bold bg-[#FF1493]/10 px-2 py-0.5 rounded border border-[#FF1493]/20">
                    {riskThreshold}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={riskThreshold}
                  onChange={(e) => setRiskThreshold(e.target.value)}
                  className="w-full h-1 bg-[#111827] rounded-lg appearance-none cursor-pointer accent-[#FF1493]"
                />
                <p className="text-[12px] text-gray-500 mt-1">
                  Complaints with a calculated threat score exceeding this value trigger immediate critical status reports.
                </p>
              </div>

              {/* Scan Interval */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div>
                  <label className="block text-gray-300 font-bold tracking-wide mb-2 flex items-center gap-2">
                    <Hourglass size={14} className="text-gray-400" />
                    Threat Scan Interval
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="10"
                      max="3600"
                      value={scanInterval}
                      onChange={(e) => setScanInterval(e.target.value)}
                      className="flex-1 rounded-lg bg-[#111827] border border-pink-500/20 p-2.5 text-white outline-none focus:border-[#FF1493] transition-all"
                    />
                    <span className="bg-[#111827] border border-pink-500/20 rounded-lg px-4 flex items-center text-gray-400">
                      seconds
                    </span>
                  </div>
                  <p className="text-[12px] text-gray-500 mt-1">
                    Frequency of database queries matching entity connections across networks.
                  </p>
                </div>

                {/* Notifications */}
                <div className="flex flex-col justify-between">
                  <div>
                    <label className="block text-gray-300 font-bold tracking-wide mb-2 flex items-center gap-2">
                      <Bell size={14} className="text-gray-400" />
                      Live Alert Desk Notifications
                    </label>
                    <p className="text-[12px] text-gray-500 mb-3">
                      Enable desktop/dashboard toast popups for newly identified threats.
                    </p>
                  </div>
                  
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => setEnableNotifications(!enableNotifications)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                        enableNotifications ? "bg-[#FF1493]" : "bg-gray-800"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          enableNotifications ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                    <span className="ml-3 text-sm text-gray-300 font-bold">
                      {enableNotifications ? "ENABLED" : "DISABLED"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: API & AI Integrations */}
          <div className="bg-[#0B1018] border border-pink-500/10 rounded-xl p-6 relative overflow-hidden group hover:border-pink-500/25 transition-all">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#FF1493]" />

            <h2 className="text-xl font-orbitron font-bold text-white mb-6 flex items-center gap-2">
              <Key size={18} className="text-[#FF1493]" />
              INTEGRATION API KEYS
            </h2>

            <div className="space-y-6">
              
              {/* Gemini Key */}
              <div>
                <label className="block text-gray-300 font-bold tracking-wide mb-2">
                  Gemini API Key (Google AI Studio)
                </label>
                <div className="relative rounded-lg overflow-hidden flex">
                  <input
                    type={showGemini ? "text" : "password"}
                    value={geminiKey}
                    onChange={(e) => setGeminiKey(e.target.value)}
                    placeholder="AIzaSy..."
                    className="flex-1 bg-[#111827] border border-pink-500/20 p-2.5 pr-12 text-white outline-none focus:border-[#FF1493] transition-all font-mono text-[14px]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowGemini(!showGemini)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showGemini ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <p className="text-[12px] text-gray-500 mt-1">
                  Primary engine used for the chatbot and threat summaries. Recommended model: `gemini-1.5-flash`.
                </p>
              </div>

              {/* OpenAI Key */}
              <div>
                <label className="block text-gray-300 font-bold tracking-wide mb-2">
                  OpenAI API Key (sk-...)
                </label>
                <div className="relative rounded-lg overflow-hidden flex">
                  <input
                    type={showOpenai ? "text" : "password"}
                    value={openaiKey}
                    onChange={(e) => setOpenaiKey(e.target.value)}
                    placeholder="sk-proj-..."
                    className="flex-1 bg-[#111827] border border-pink-500/20 p-2.5 pr-12 text-white outline-none focus:border-[#FF1493] transition-all font-mono text-[14px]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowOpenai(!showOpenai)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showOpenai ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <p className="text-[12px] text-gray-500 mt-1">
                  Optional fallback API key for older OpenAI-based operations.
                </p>
              </div>


              {/* VirusTotal Key */}
              <div>
                <label className="block text-gray-300 font-bold tracking-wide mb-2">
                  VirusTotal Threat Intelligence Key
                </label>
                <div className="relative rounded-lg overflow-hidden flex">
                  <input
                    type={showVt ? "text" : "password"}
                    value={vtKey}
                    onChange={(e) => setVtKey(e.target.value)}
                    placeholder="Enter VirusTotal API key..."
                    className="flex-1 bg-[#111827] border border-pink-500/20 p-2.5 pr-12 text-white outline-none focus:border-[#FF1493] transition-all font-mono text-[14px]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowVt(!showVt)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showVt ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <p className="text-[12px] text-gray-500 mt-1">
                  Used for checking domain/IP threat profiles automatically during criminal investigations.
                </p>
              </div>

            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="bg-[#FF1493] hover:bg-pink-700 text-white font-orbitron font-bold tracking-wide px-8 py-3 rounded-lg border border-pink-400/20 shadow-lg shadow-pink-500/10 flex items-center gap-2 hover:scale-[1.02] disabled:scale-100 disabled:opacity-50 transition-all cursor-pointer"
            >
              {saving ? (
                <>
                  <RefreshCw className="animate-spin" size={16} />
                  SAVING CONFIG...
                </>
              ) : (
                <>
                  <Save size={16} />
                  SAVE CONFIGURATION
                </>
              )}
            </button>
          </div>

        </form>
      </motion.div>
    </div>
  );
}
