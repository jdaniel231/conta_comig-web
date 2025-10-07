import React from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouterProps {
  children: React.ReactNode;
}

export default function ProtectedRouter({ children }: ProtectedRouterProps) {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return children;
}