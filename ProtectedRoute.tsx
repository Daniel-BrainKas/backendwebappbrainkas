
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactElement;
  unlockRequired?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, unlockRequired = true }) => {
  const { currentUser, isUnlocked, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    // You can replace this with a proper loading spinner component
    return (
        <div className="flex items-center justify-center h-screen bg-background">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
        </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (unlockRequired && !isUnlocked) {
    return <Navigate to="/pin" state={{ from: location }} replace />;
  }
  
  return children;
};

export default ProtectedRoute;
