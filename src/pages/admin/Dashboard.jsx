import Layout from "../../components/Layout";

export default function Dashboard() {
  return (
    <Layout>
      {/* Dashboard Title */}
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <div className="text-sm text-gray-500">Total Claims</div>
              <div className="text-3xl font-bold text-gray-800 mt-1">1,234</div>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <div className="text-sm text-gray-500">Flagged</div>
              <div className="text-3xl font-bold text-red-600 mt-1">72</div>
            </div>
            <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
              <div className="text-sm text-gray-500">Precision@Top100</div>
              <div className="text-3xl font-bold text-green-600 mt-1">86%</div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              Recent Activity
            </h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li> Provider A flagged for high billing — <span className="text-gray-500">2 hours ago</span></li>
              <li> Claim #C-123 processed automatically — <span className="text-gray-500">5 hours ago</span></li>
              <li> New dataset uploaded — <span className="text-gray-500">yesterday</span></li>
            </ul>
          </div>
    </Layout>
  );
}
