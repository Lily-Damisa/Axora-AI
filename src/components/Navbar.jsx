
import React from 'react'
import logo from '../assets/axora_logo2.png';

export default function Navbar() {
  return (
    <header className="bg-white p-4 border-b">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <img src={logo} alt="Axora" className="h-10 w-10" />
          <div>
            <div className="text-sm font-semibold">Axora Admin</div>
            {/* <div className="text-xs text-gray-500">Claims & Fraud</div> */}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:block">
            <input
              aria-label="Search"
              placeholder="Search claims or providers"
              className="border rounded px-3 py-1 text-sm w-64 focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div className="flex items-center space-x-3">
            <button className="text-sm text-gray-600">Settings</button>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs text-gray-700">A</div>
          </div>
        </div>
      </div>
    </header>
  )
}
