import { Routes, Route } from "react-router-dom";
import OfficerDashboard from "./OfficerDashboard";
import CitizenPortal from "./pages/CitizenPortal";
import ComplaintDetails from "./pages/ComplaintDetails";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<OfficerDashboard />} />
      <Route path="/citizen" element={<CitizenPortal />} />
      <Route path="/complaint/:id" element={<ComplaintDetails />} />
    </Routes>
  );
}