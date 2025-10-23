import React from 'react';
import Layout from "../../components/Layout";


const mock = [
  {id: 'C-1001', provider: 'Provider A', amount: 1200, risk: 0.92},
  {id: 'C-1002', provider: 'Provider B', amount: 300, risk: 0.12},
  {id: 'C-1003', provider: 'Provider C', amount: 4500, risk: 0.87},
]

export default function FraudDetection() {
  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">Fraud Detection</h1>

      <div className="bg-white rounded shadow p-4 mb-4">
        <h2 className="font-semibold">Top Suspicious Claims</h2>
        <table className="min-w-full mt-2 table-auto">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-2 text-left">Claim ID</th>
              <th className="p-2 text-left">Provider</th>
              <th className="p-2 text-left">Amount</th>
              <th className="p-2 text-left">Risk Score</th>
            </tr>
          </thead>
          <tbody>
            {mock.map((m, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">{m.id}</td>
                <td className="p-2">{m.provider}</td>
                <td className="p-2">{m.amount}</td>
                <td className="p-2">
                  <div className="w-40 bg-gray-100 h-3 rounded-full overflow-hidden">
                    <div style={{width: `${m.risk*100}%`}} className={`h-3 ${m.risk>0.7 ? 'bg-red-500' : 'bg-yellow-400'}`}></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded shadow p-4">
        <h2 className="font-semibold">Analytics</h2>
        <p className="text-sm text-gray-600">Precision@Top100: 86% · Flagged: 72</p>
      </div>
    </Layout>
  )
}
