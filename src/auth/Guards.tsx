import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';

function Loading() {
  return (
    <main className="auth">
      <p className="auth__muted">Loading…</p>
    </main>
  );
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Loading />;
  // Keep the hash so email-link errors (e.g. an expired link) reach the login page.
  if (!session) return <Navigate to={{ pathname: '/login', hash: location.hash }} replace state={{ from: location.pathname + location.search }} />;
  return <>{children}</>;
}

// The admin check here only decides what to show. The database enforces
// access with Row Level Security, so a non-admin sees no other users' data.
export function RequireAdmin({ children }: { children: ReactNode }) {
  const { session, isAdmin, loading } = useAuth();
  if (loading) return <Loading />;
  if (!session) return <Navigate to="/login" replace state={{ from: '/admin' }} />;
  if (!isAdmin) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}
