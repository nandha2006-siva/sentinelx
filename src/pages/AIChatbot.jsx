import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Cpu, AlertCircle, Sparkles, Settings } from "lucide-react";
import api from "../services/api";

export default function AIChatbot({ setActiveTab }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello Officer. I am SentinelX AI. How can I assist your investigation today?",
    },
  ]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(true);
  
  const chatEndRef = useRef(null);

  // Check key status on mount
  useEffect(() => {
    checkApiKey();
  }, []);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const checkApiKey = async () => {
    try {
      const res = await api.get("/settings");
      const keys = res.data?.apiKeys || {};
      const key = keys.gemini || keys.openai;
      if (!key || key.startsWith("sk-proj-***") || key.startsWith("AIzaSy***") || key === "") {
        setHasApiKey(false);
      } else {
        setHasApiKey(true);
      }
    } catch (err) {
      console.error("Failed to fetch API settings:", err);
    }
  };

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if (!question.trim() || loading) return;

    const userMsg = { role: "user", content: question };
    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setQuestion("");
    setLoading(true);

    try {
      const response = await api.post("/chatbot/ask", {
        messages: updatedHistory.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      });

      const assistantMsg = {
        role: "assistant",
        content: response.data.answer,
      };
      setMessages([...updatedHistory, assistantMsg]);
      
      // Re-evaluate API key check in case it returned the key-error message
      if (response.data.answer.includes("Gemini API Key Not Configured") || response.data.answer.includes("OpenAI API Key Not Configured")) {
        setHasApiKey(false);
      } else {
        setHasApiKey(true);
      }
    } catch (err) {
      console.error("Chatbot transmission failed:", err);
      setMessages([
        ...updatedHistory,
        {
          role: "assistant",
          content:
            "⚠️ **Network Transmission Failure:** Could not reach SentinelX backend. Please verify that the system servers are online.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#05070A] font-rajdhani overflow-hidden">
      {/* Header */}
      <div className="border-b border-pink-500/20 p-6 flex justify-between items-center bg-[#070b12]">
        <div>
          <h1 className="text-3xl font-bold font-orbitron text-[#FF1493] flex items-center gap-2">
            <Cpu className="text-[#FF1493]" size={28} />
            SENTINELX INVESTIGATOR AI
          </h1>
          <p className="text-gray-400 mt-2 text-[14px]">
            AI Intelligence Suite for cybercrime tracking, law reference, and VPA/IP investigation.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-[12px] font-orbitron text-emerald-400 font-bold tracking-widest bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/25">
            ONLINE
          </span>
        </div>
      </div>

      {/* API Key Missing Banner */}
      {!hasApiKey && (
        <div className="bg-amber-950/30 border-b border-amber-500/20 p-3.5 px-6 flex items-center justify-between text-amber-400 text-sm">
          <div className="flex items-center gap-3">
            <AlertCircle size={18} className="shrink-0 animate-pulse text-amber-500" />
            <span>
              <strong>Gemini API Key is missing:</strong> The AI chatbot is running in simulation mode. Configure a key to enable real answers.
            </span>
          </div>
          {setActiveTab && (
            <button
              onClick={() => setActiveTab("settings")}
              className="flex items-center gap-1.5 text-xs font-orbitron font-bold text-white bg-amber-600 hover:bg-amber-700 px-3 py-1.5 rounded transition-all shadow-md shadow-amber-900/10 cursor-pointer"
            >
              <Settings size={12} />
              CONFIGURE KEY
            </button>
          )}
        </div>
      )}

      {/* Messages Console */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-pink-500/10">
        <AnimatePresence initial={false}>
          {messages.map((msg, index) => {
            const isUser = msg.role === "user";
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] rounded-xl p-4 shadow-lg ${
                    isUser
                      ? "bg-[#FF1493]/10 border border-[#FF1493]/30 text-white ml-auto"
                      : "bg-[#0B1018] border border-pink-500/10 text-gray-200"
                  }`}
                  style={isUser ? { boxShadow: "0 0 15px rgba(255,20,147,0.05)" } : {}}
                >
                  {!isUser && (
                    <div className="flex items-center gap-1.5 text-[#FF1493] text-xs font-orbitron font-bold tracking-widest mb-1.5">
                      <Sparkles size={12} />
                      SENTINEL AI
                    </div>
                  )}
                  <p className="whitespace-pre-wrap leading-relaxed text-[15px] font-medium tracking-wide">
                    {msg.content}
                  </p>
                </div>
              </motion.div>
            );
          })}

          {/* Thinking Loader */}
          {loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="bg-[#0B1018] border border-pink-500/10 rounded-xl p-4 text-gray-400 max-w-[75%]">
                <div className="flex items-center gap-1.5 text-[#FF1493] text-xs font-orbitron font-bold tracking-widest mb-2">
                  <Sparkles size={12} className="animate-spin" />
                  SENTINEL AI IS ANALYZING
                </div>
                <div className="flex space-x-1.5 items-center justify-start h-4 px-2">
                  <span className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={chatEndRef} />
      </div>

      {/* Input console */}
      <form
        onSubmit={handleSend}
        className="border-t border-pink-500/20 p-5 flex gap-3 bg-[#070b12]"
      >
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={hasApiKey ? "Ask Sentinel AI (e.g. 'How do I track IP 192.168.1.1?')..." : "Type a simulated prompt..."}
          disabled={loading}
          className="flex-1 rounded-lg bg-[#111827] border border-pink-500/20 p-3.5 text-white outline-none focus:border-[#FF1493] transition-all text-[15px] placeholder-gray-500 disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="bg-[#FF1493] hover:bg-pink-700 text-white px-6 rounded-lg font-orbitron font-bold tracking-wider border border-pink-400/20 flex items-center gap-2 hover:scale-[1.02] active:scale-95 disabled:scale-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          <Send size={15} />
          SEND
        </button>
      </form>
    </div>
  );
}