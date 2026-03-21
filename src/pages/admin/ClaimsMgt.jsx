import React, { useState } from "react";
import Layout from "../../components/Layout";


function parseCSV(text) {
  const lines = text.split("\n").filter(Boolean);
  const headers = lines[0].split(",");
  const rows = lines.slice(1).map((l) => {
    const vals = l.split(",");
    const obj = {};
    headers.forEach((h, i) => (obj[h.trim()] = vals[i] ? vals[i].trim() : ""));
    return obj;
  });
  return rows;
}

export default function ClaimsMgt() {
  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";
  const [claims, setClaims] = useState([]);
  const [loadingIds, setLoadingIds] = useState({});

  // helper to call backend predict
  async function predictClaim(payload) {
    try {
      const res = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const txt = await res.text();
        console.error("Predict error", txt);
        return { fraud: null, fraud_probability: null };
      }
      return await res.json();
    } catch (err) {
      console.error("Network error:", err);
      return { fraud: null, fraud_probability: null };
    }
  }

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const text = await file.text();
    const rows = parseCSV(text);
    // Optionally preview then call predictions for each row
    const enriched = await Promise.all(
      rows.map(async (r, idx) => {
        // map CSV fields to model feature names expected by backend
        const payload = {
          InscClaimAmtReimbursed: parseFloat(r.InscClaimAmtReimbursed || r.amount || r.billed_amount || 0),
          DeductibleAmtPaid: parseFloat(r.DeductibleAmtPaid || r.deductible || 0),
          duration_days: parseInt(r.duration_days || r.claim_duration || 0) || 0,
          num_diagnoses: parseInt(r.num_diagnoses || r.diagnoses_count || 0) || 0,
          num_procedures: parseInt(r.num_procedures || r.procedures_count || 0) || 0,
          is_inpatient: r.is_inpatient ? parseInt(r.is_inpatient) : (r.type === "inpatient" ? 1 : 0),
          age_at_claim: parseInt(r.age_at_claim || r.age || 0) || 0,
          NoOfMonths_PartACov: parseInt(r.NoOfMonths_PartACov || r.monthsA || 0) || 0,
          NoOfMonths_PartBCov: parseInt(r.NoOfMonths_PartBCov || r.monthsB || 0) || 0,
          chronic_count: parseInt(r.chronic_count || r.chronic || 0) || 0,
        };
        const pred = await predictClaim(payload);
        return { ...r, fraud: pred.fraud, fraud_probability: pred.fraud_probability, status: "Processed" };
      })
    );
    setClaims((prev) => [...prev, ...enriched]);
  };

  // Manual submit
  const [form, setForm] = useState({
    claim_id: "",
    provider: "",
    InscClaimAmtReimbursed: "",
    DeductibleAmtPaid: "",
    duration_days: "",
    num_diagnoses: "",
    num_procedures: "",
    is_inpatient: 0,
    age_at_claim: "",
    // NoOfMonths_PartACov: "",
    // NoOfMonths_PartBCov: "",
    chronic_count: "",
    date: "",
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      InscClaimAmtReimbursed: parseFloat(form.InscClaimAmtReimbursed || 0),
      DeductibleAmtPaid: parseFloat(form.DeductibleAmtPaid || 0),
      duration_days: parseInt(form.duration_days || 0) || 0,
      num_diagnoses: parseInt(form.num_diagnoses || 0) || 0,
      num_procedures: parseInt(form.num_procedures || 0) || 0,
      is_inpatient: parseInt(form.is_inpatient) || 0,
      age_at_claim: parseInt(form.age_at_claim || 0) || 0,
      // NoOfMonths_PartACov: parseInt(form.NoOfMonths_PartACov || 0) || 0,
      // NoOfMonths_PartBCov: parseInt(form.NoOfMonths_PartBCov || 0) || 0,
      chronic_count: parseInt(form.chronic_count || 0) || 0,
    };
    const pred = await predictClaim(payload);
    const record = {
      claim_id: form.claim_id || `m-${Date.now()}`,
      provider: form.provider || "manual",
      billed_amount: form.InscClaimAmtReimbursed,
      date: form.date,
      fraud: pred.fraud,
      fraud_probability: pred.fraud_probability,
      status: "Processed",
    };
    setClaims((prev) => [record, ...prev]);
    setForm({
      claim_id: "",
      provider: "",
      InscClaimAmtReimbursed: "",
      DeductibleAmtPaid: "",
      duration_days: "",
      num_diagnoses: "",
      num_procedures: "",
      is_inpatient: 0,
      age_at_claim: "",
      // NoOfMonths_PartACov: "",
      // NoOfMonths_PartBCov: "",
      chronic_count: "",
      date: "",
    });
  };

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-8">Claims Management</h1>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 bg-white rounded-xl shadow flex flex-col items-start">
              <div className="text-sm text-gray-500">Total Claims</div>
              <div className="text-2xl font-bold text-gray-800 mt-1">{claims.length}</div>
            </div>
            <div className="p-6 bg-white rounded-xl shadow flex flex-col items-start">
              <div className="text-sm text-gray-500">Flagged as Fraud</div>
              <div className="text-2xl font-bold text-red-600 mt-1">{claims.filter(c => c.fraud).length}</div>
            </div>
            <div className="p-6 bg-white rounded-xl shadow flex flex-col items-start">
              <div className="text-sm text-gray-500">Avg. Fraud Probability</div>
              <div className="text-2xl font-bold text-blue-600 mt-1">
                {claims.length ? (claims.reduce((acc, c) => acc + (c.fraud_probability || 0), 0) / claims.length * 100).toFixed(1) + '%' : '--'}
              </div>
            </div>
          </div>

          {/* Manual form for small clinics */}
          <div className="mb-8 p-6 bg-white rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Submit Claim (Manual)</h2>
            <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* ...existing form fields... */}
              <input name="claim_id" value={form.claim_id} onChange={handleFormChange} placeholder="Claim ID" className="p-3 border rounded" required />
              <input name="provider" value={form.provider} onChange={handleFormChange} placeholder="Provider" className="p-3 border rounded" required />
              <input name="InscClaimAmtReimbursed" value={form.InscClaimAmtReimbursed} onChange={handleFormChange} placeholder="Amount" type="number" className="p-3 border rounded" required />
              <input name="DeductibleAmtPaid" value={form.DeductibleAmtPaid} onChange={handleFormChange} placeholder="Deductible" type="number" className="p-3 border rounded" required />
              <input name="duration_days" value={form.duration_days} onChange={handleFormChange} placeholder="Duration (days)" type="number" className="p-3 border rounded" />
              <input name="num_diagnoses" value={form.num_diagnoses} onChange={handleFormChange} placeholder="Num diagnoses" type="number" className="p-3 border rounded" />
              <input name="num_procedures" value={form.num_procedures} onChange={handleFormChange} placeholder="Num procedures" type="number" className="p-3 border rounded" />
              <select name="is_inpatient" value={form.is_inpatient} onChange={handleFormChange} className="p-3 border rounded">
                <option value={0}>Outpatient</option>
                <option value={1}>Inpatient</option>
              </select>
              <input name="age_at_claim" value={form.age_at_claim} onChange={handleFormChange} placeholder="Age" type="number" className="p-3 border rounded" />
              <input name="NoOfMonths_PartACov" value={form.NoOfMonths_PartACov} onChange={handleFormChange} placeholder="Months Part A" type="number" className="p-3 border rounded" />
              <input name="NoOfMonths_PartBCov" value={form.NoOfMonths_PartBCov} onChange={handleFormChange} placeholder="Months Part B" type="number" className="p-3 border rounded" />
              <input name="chronic_count" value={form.chronic_count} onChange={handleFormChange} placeholder="Chronic count" type="number" className="p-3 border rounded" />
              <input name="date" value={form.date} onChange={handleFormChange} placeholder="Date" type="date" className="p-3 border rounded" />
              <button type="submit" className="col-span-1 md:col-span-2 bg-blue-600 text-white py-3 px-4 rounded hover:bg-blue-700 font-semibold">Submit Claim</button>
            </form>
          </div>

          {/* CSV Upload for large clinics */}
          <div className="mb-8 p-6 bg-white rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Bulk Upload (CSV)</h2>
            <label className="block mb-2 text-sm font-medium">Upload Claims CSV</label>
            <input type="file" accept=".csv" onChange={handleFile} className="mb-2" />
          </div>

          {/* Claims Table */}
          <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3 text-left">Claim ID</th>
                  <th className="p-3 text-left">Provider</th>
                  <th className="p-3 text-left">Amount</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 text-left">Fraud Score</th>
                </tr>
              </thead>
              <tbody>
                {claims.slice(0, 50).map((c, idx) => (
                  <tr key={idx} className="border-t hover:bg-gray-50">
                    <td className="p-3 font-medium text-gray-700">{c.claim_id || c.id || "—"}</td>
                    <td className="p-3">{c.provider_id || c.provider || "—"}</td>
                    <td className="p-3">{c.billed_amount || c.amount || c.InscClaimAmtReimbursed || "—"}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${c.status === "Processed" ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-700"}`}>
                        {c.status || "Processed"}
                      </span>
                    </td>
                    <td className="p-3">{c.date || "—"}</td>
                    <td className="p-3">
                      {c.fraud_probability !== undefined ? (
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${c.fraud_probability > 0.7 ? "bg-red-100 text-red-700" : c.fraud_probability > 0.3 ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}>
                          {(c.fraud_probability*100).toFixed(1) + "%"}
                        </span>
                      ) : (
                        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">{c.fraud ? "Flagged" : "—"}</span>
                      )}
                    </td>
                  </tr>
                ))}
                {claims.length === 0 && (
                  <tr>
                    <td className="p-4 text-center text-gray-500" colSpan="6">
                      No claims loaded. Submit manually or upload CSV.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
    </Layout>
  );
}