// src/admin/AdminRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

import AdminLayout from "./AdminLayout";
import AdminLogin from "./AdminLogin";
import Dashboard from "./Dashboard";
import Tests from "./Tests";
import Sections from "./Sections";
import Questions from "./Questions";
import Attempts from "./Attempts";  // ✅ Missing import FIXED
import ImportSet from "./ImportSet"; 

export default function AdminRoutes() {
  return (
    <Routes>

      {/* 🔥 Login page (no sidebar) */}
      <Route path="login" element={<AdminLogin />} />

      {/* 🔥 Authenticated admin layout */}
      <Route path="/" element={<AdminLayout />}>

        <Route path="dashboard" element={<Dashboard />} />
        <Route path="tests" element={<Tests />} />

        {/* Add ?test=ID to manage sections */}
        <Route path="sections" element={<Sections />} />

        {/* Add ?section=ID&test=ID to manage questions */}
        <Route path="questions" element={<Questions />} />

        {/* 🔥 Attempts analytics page */}
        <Route path="attempts" element={<Attempts />} />   {/* FIXED */}

        <Route path="import" element={<ImportSet />} />

      </Route>

    </Routes>
  );
}
