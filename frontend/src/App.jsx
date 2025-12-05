// frontend/src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./components/LoginPage.jsx";
import POSPage from "./components/POSPage.jsx";
import AdminPage from "./components/AdminPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <Routes>
      {/* Home = POS */}
      <Route path="/" element={<POSPage />} />
      <Route path="/pos" element={<POSPage />} />

      {/* Admin login */}
      <Route path="/login" element={<LoginPage />} />

      {/* Admin panel (admin-only) */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly>
            <AdminPage />
          </ProtectedRoute>
        }
      />

      {/* Anything else → POS */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
