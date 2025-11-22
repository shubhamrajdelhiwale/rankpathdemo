import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6 space-y-6">
        <h1 className="text-xl font-bold text-blue-600">Admin Panel</h1>

        <nav className="flex flex-col space-y-3">
          <Link className="text-gray-700 hover:text-blue-600" to="/admin/dashboard">📊 Dashboard</Link>
          <Link className="text-gray-700 hover:text-blue-600" to="/admin/tests">📝 Tests</Link>
          <Link className="text-gray-700 hover:text-blue-600" to="/admin/attempts">📈 Attempts</Link>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
