import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import PDashboard from "./pages/provider/PDashboard";
import Dashboard from "./pages/admin/Dashboard";
import ClaimsMgt from "./pages/admin/ClaimsMgt";
import FraudDetection from "./pages/admin/FraudDetection";
// import ClaimForm from "./pages/provider/ClaimForm"; 

export default function App() {
  return (
      <div className="min-h-screen flex bg-gray-100">
        {/* <Sidebar /> */}
        <div className="flex-1 flex flex-col">
          {/* <Navbar /> */}
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/admin/dashboard" element={<Dashboard />} />
              <Route path="/admin/claims" element={<ClaimsMgt />} />
              <Route path="/admin/fraud" element={<FraudDetection />} />
              <Route path="/provider/dashboard" element={<PDashboard />} />
              <Route path="*" element={<div>Page not found</div>} />
            </Routes>
          </main>
        </div>
      </div>
  );
}
