import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { AuthLoadingIndicator } from './AuthLoadingIndicator';

interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export function ProtectedRoute({ children, redirectTo = '/auth' }: ProtectedRouteProps) {
  const { user, loading, isInitialized } = useAuthStore();
  const location = useLocation();

  if (!isInitialized || loading) {
    return <AuthLoadingIndicator />;
  }

  if (!user) {
    // Store the current path so we can redirect back after login
    const from = location.pathname + location.search;
    return <Navigate to={`${redirectTo}?redirect=${encodeURIComponent(from)}`} replace />;
  }

  return <>{children}</>;
}