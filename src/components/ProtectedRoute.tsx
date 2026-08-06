import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRole?: 'customer' | 'artist' | 'admin';
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRole }) => {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '80vh',
        backgroundColor: '#080808',
        color: '#d4af37',
        fontFamily: "'Prompt', sans-serif"
      }}>
        <div className="spinner">กำลังโหลดข้อมูล...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && profile?.role !== allowedRole) {
    // If checking artist route and role is admin, let them pass
    if (allowedRole === 'artist' && profile?.role === 'admin') {
      return <>{children}</>;
    }
    // If an artist or admin tries to access customer page, or customer tries to access artist dashboard
    if (profile?.role === 'artist' || profile?.role === 'admin') {
      return <Navigate to="/backoffice" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};
