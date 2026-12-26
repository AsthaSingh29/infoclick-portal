import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { useAuthInfo } from '../context/AuthContext';

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoaded, isSignedIn } = useAuthInfo();
  const location = useLocation();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dot-grid p-6">
        <div className="neo-card rounded-3xl px-8 py-6 flex items-center gap-3 bg-yellow-300">
          <div className="w-10 h-10 rounded-xl bg-[#2563EB] border-2 border-[#0F172A] text-white flex items-center justify-center animate-bounce">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-[#0F172A]">Loading InfoClick…</p>
            <p className="text-xs font-semibold text-[#0F172A]/75">Verifying your session securely</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
};
