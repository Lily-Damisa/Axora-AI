
import React from 'react'
import { NavLink, useNavigate } from "react-router-dom";
import logo from '../assets/axora_logo2.png';

export default function Sidebar({ setRoute }) {
   const navigate = useNavigate();
  return (
    <aside className="w-64 bg-white border-r h-screen sticky top-0">
      <div className="p-4 border-b flex items-center space-x-3">
        <img src={logo} alt="Axora Logo" className="h-10 w-10" />
        <div>
          <div className="text-lg font-bold">Axora</div>
          <div className="text-xs text-gray-500">Claims Management Dashboard</div>
        </div>
      </div>
      <nav className="p-4 space-y-1">
        <NavLink to="/admin/dashboard" className={({isActive}) => `block p-3 rounded ${isActive ? 'bg-gray-100 font-semibold' : 'hover:bg-gray-50'}`}>Dashboard</NavLink>
        <NavLink to="/admin/claims" className={({isActive}) => `block p-3 rounded ${isActive ? 'bg-gray-100 font-semibold' : 'hover:bg-gray-50'}`}>Claims Management</NavLink>
        <NavLink to="/admin/fraud" className={({isActive}) => `block p-3 rounded ${isActive ? 'bg-gray-100 font-semibold' : 'hover:bg-gray-50'}`}>Fraud Detection</NavLink>
      </nav>
    </aside>
  )
}
