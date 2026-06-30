import AIChatbot from "./pages/AIChatbot";
import ComplaintAnalysis from "./pages/ComplaintAnalysis";
import SettingsPage from "./pages/SettingsPage";
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/dashboard/Dashboard';
import PlaceholderPage from './components/dashboard/PlaceholderPage';

const pageLabels = {
  dashboard: "Dashboard",
  complaints: "Complaint Analysis",
  network: "Criminal Network",
  chatbot: "AI Chatbot",
  settings: "Settings",
};

export default function OfficerDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex flex-col h-screen bg-[#05070A] text-gray-200 overflow-hidden">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-1 overflow-hidden"
          >
            {activeTab === "dashboard" ? (
              <Dashboard />
            ) : activeTab === "complaints" ? (
              <ComplaintAnalysis />
            ) : activeTab === "chatbot" ? (
              <AIChatbot setActiveTab={setActiveTab} />
            ) : activeTab === "settings" ? (
              <SettingsPage />
            ) : (
              <PlaceholderPage
                title={pageLabels[activeTab] || activeTab}
              />
            )}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}