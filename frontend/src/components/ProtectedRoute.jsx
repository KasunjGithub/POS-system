// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, adminOnly }) => {
  const token = localStorage.getItem("kasun_token");
  const role = localStorage.getItem("kasun_role");

  // Not logged in → go to login
  if (!token) return <Navigate to="/login" />;

  // Route is admin-only but user is not admin → send to POS page
  if (adminOnly && role !== "admin") {
    return <Navigate to="/pos" />;
  }

  // Otherwise show the requested page
  return children;
};

export default ProtectedRoute;
