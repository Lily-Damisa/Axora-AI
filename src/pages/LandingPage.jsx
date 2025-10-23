
import { Link } from "react-router-dom";
import logo from "../assets/axora_logo.png";

export default function LandingPage({ setRole }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl max-w-3xl w-full p-8">
        <div className="text-center mb-8">
          <img
            src={logo}
            alt="Axora Logo"
            className="h-16 mx-auto mb-4"
          />
          <p className="text-gray-500">
            Smart AI Claims Processing & Fraud Detection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Admin Card */}
          <Link
            to="/admin/dashboard"
            onClick={() => setRole("admin")}
            className="group p-6 border rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100 hover:shadow-lg transition transform hover:-translate-y-1"
          >
            {/* <ShieldCheck className="h-12 w-12 text-indigo-600 mb-4" /> */}
            <h2 className="text-xl font-semibold text-gray-800">Admin</h2>
            <p className="text-gray-500">
              Manage claims, detect fraud, and oversee provider operations.
            </p>
          </Link>

          {/* Healthcare Provider Card */}
          <Link
            to="/provider/dashboard"
            onClick={() => setRole("provider")}
            className="group p-6 border rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-lg transition transform hover:-translate-y-1"
          >
            {/* <Stethoscope className="h-12 w-12 text-blue-600 mb-4" /> */}
            <h2 className="text-xl font-semibold text-gray-800">
              Healthcare Provider
            </h2>
            <p className="text-gray-500">
              Submit claims, track statuses, and communicate with Axora admins.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
