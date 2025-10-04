import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // Check for token in localStorage (or sessionStorage)
  const token = localStorage.getItem("token");
  if (!token) {
    // Redirect to login if no token
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
