
import axios from "axios";
import { useState } from "react";
import logo2 from "../../assets/axora_logo2.png";

export default function ProviderDashboard() {
  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  const [formData, setFormData] = useState({
    InscClaimAmtReimbursed: "",
    DeductibleAmtPaid: "",
    num_diagnoses: "",
    num_procedures: "",
    is_inpatient: "",
    age_at_claim: "",
    chronic_cond_count: "",
    claim_duration: "",
    months_covered: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/predict`, {
        ...formData,
        InscClaimAmtReimbursed: parseFloat(formData.InscClaimAmtReimbursed),
        DeductibleAmtPaid: parseFloat(formData.DeductibleAmtPaid),
        num_diagnoses: parseInt(formData.num_diagnoses),
        num_procedures: parseInt(formData.num_procedures),
        is_inpatient: parseInt(formData.is_inpatient),
        age_at_claim: parseInt(formData.age_at_claim),
        chronic_cond_count: parseInt(formData.chronic_cond_count),
        claim_duration: parseInt(formData.claim_duration),
        months_covered: parseInt(formData.months_covered),
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex items-center mb-8">
        <img src={logo2} alt="Axora Logo" className="h-10 w-10 mr-2" />
        <h1 className="text-3xl font-bold">Provider Dashboard</h1>
      </div>

      {/* Summary Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="p-6 bg-white rounded-xl shadow flex flex-col items-start">
          <div className="text-sm text-gray-500">Last Prediction</div>
          <div className={`text-lg font-bold mt-1 ${result ? (result.fraud ? "text-red-600" : "text-green-600") : "text-gray-800"}`}>
            {result ? (result.fraud ? "Fraudulent" : "Legitimate") : "—"}
          </div>
          {result && (
            <div className="text-xs text-gray-500 mt-1">Probability: {result.fraud_probability}</div>
          )}
        </div>
        <div className="p-6 bg-white rounded-xl shadow flex flex-col items-start">
          <div className="text-sm text-gray-500">Total Claims Submitted</div>
          <div className="text-lg font-bold text-blue-600 mt-1">—</div>
        </div>
      </div>

      {/* Claim Form */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Submit Claim for Fraud Detection</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.keys(formData).map((field) => (
            <input
              key={field}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              placeholder={field.replace(/_/g, ' ')}
              className="border p-3 rounded"
              required
            />
          ))}
          <button
            type="submit"
            className="col-span-1 md:col-span-2 bg-blue-600 text-white py-3 px-4 rounded hover:bg-blue-700 font-semibold"
          >
            Submit Claim
          </button>
        </form>
      </div>

      {/* Prediction Result */}
      {result && (
        <div className="mt-6 bg-white p-6 rounded-xl shadow flex flex-col items-start">
          <h3 className="text-xl font-bold mb-2">Prediction Result</h3>
          <div className="flex items-center mb-2">
            <span className={`px-3 py-1 rounded-full font-semibold text-sm ${result.fraud ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>
              {result.fraud ? "Fraudulent Claim" : "Legitimate Claim"}
            </span>
          </div>
          <div className="text-gray-700 text-sm">
            <strong>Probability:</strong> {result.fraud_probability}
          </div>
        </div>
      )}
    </div>
  );
}
