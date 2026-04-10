import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { user, loading } = useAuth();

  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-600"></div>
        <p className="ml-4 text-red-600 font-semibold">Validando sesión...</p>
      </div>
    );
  }

  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  
  return children;
};

export default ProtectedRoute;
