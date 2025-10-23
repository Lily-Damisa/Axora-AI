export default function ProviderLogin() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Healthcare Provider Login
        </h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded-lg mb-4"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded-lg mb-6"
        />
        <button className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
          Login
        </button>
      </div>
    </div>
  );
}
