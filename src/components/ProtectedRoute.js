// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');

  if (!token || token.length < 20) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
