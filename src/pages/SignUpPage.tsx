import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { SignUp } from '@clerk/clerk-react';
import { ArrowLeft, ArrowRight, GraduationCap, ShieldCheck, Zap } from 'lucide-react';
import { appPath, clerkNeoAppearance, isClerkConfigured } from '../config/clerkConfig';
import { useAuthInfo } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export const SignUpPage: React.FC = () => {
  const { previewSignIn, isSignedIn } = useAuthInfo();
  const { setRole } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'student' | 'admin'>('student');
  const [error, setError] = useState('');

  if (isSignedIn) {
    return <Navigate to="/dashboard" replace />;
  }

  const handlePreviewSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    previewSignIn({ fullName, email, role: selectedRole });
    setRole(selectedRole);
    navigate(selectedRole === 'admin' ? '/admin' : '/dashboard', { replace: true });
  };

  return (
    <div className="relative min-h-screen bg-dot-grid flex flex-col justify-between overflow-hidden">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-cyan-300/40 blur-3xl animate-blob" />
        <div className="absolute bottom-0 -left-20 w-96 h-96 rounded-full bg-yellow-300/35 blur-3xl animate-blob-slow" />
      </div>

      <header className="max-w-5xl w-full mx-auto px-4 sm:px-6 pt-6 flex items-center justify-between">
        <Link to="/login" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#06B6D4] to-[#10B981] border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] flex items-center justify-center text-white">
            <Zap className="w-5 h-5" />
          </div>
          <span className="font-display text-2xl font-bold text-[#0F172A]">
            Info<span className="text-[#2563EB]">Click</span>
          </span>
        </Link>

        <Link
          to="/login"
          className="neo-btn px-4 py-2 rounded-xl bg-white text-xs font-extrabold text-[#0F172A] flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 py-10">
        {isClerkConfigured ? (
          <div className="w-full max-w-[440px]">
            <SignUp
              routing="path"
              path={appPath('/signup')}
              signInUrl={appPath('/login')}
              forceRedirectUrl={appPath('/dashboard')}
              appearance={clerkNeoAppearance}
            />
          </div>
        ) : (
          <div className="neo-card rounded-3xl overflow-hidden bg-white w-full max-w-md">
            <div className="px-6 py-4 bg-emerald-300 border-b-2 border-[#0F172A]">
              <h1 className="font-display text-2xl font-bold text-[#0F172A]">
                Create InfoClick Account
              </h1>
              <p className="text-xs font-semibold text-[#0F172A]/80 mt-0.5">
                Preview sign-up (add VITE_CLERK_PUBLISHABLE_KEY for live Clerk)
              </p>
            </div>

            <form onSubmit={handlePreviewSignUp} className="p-6 space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-rose-100 border-2 border-rose-500 text-rose-800 text-xs font-extrabold">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedRole('student')}
                  className={`neo-btn py-2 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                    selectedRole === 'student' ? 'bg-yellow-300' : 'bg-white'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" /> Student
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole('admin')}
                  className={`neo-btn py-2 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                    selectedRole === 'admin' ? 'bg-violet-300' : 'bg-white'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" /> Admin
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wide text-[#0F172A] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Priya Nair"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-[#0F172A] text-sm font-semibold focus:bg-yellow-50 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wide text-[#0F172A] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="priya.nair@college.edu.in"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-[#0F172A] text-sm font-semibold focus:bg-yellow-50 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wide text-[#0F172A] mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-[#0F172A] text-sm font-semibold focus:bg-yellow-50 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full neo-btn py-3 rounded-xl bg-[#2563EB] text-white font-display font-bold text-sm flex items-center justify-center gap-2"
              >
                Create Account & Continue
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-center text-xs font-semibold text-slate-600">
                Already registered?{' '}
                <Link to="/login" className="text-[#2563EB] font-extrabold hover:underline">
                  Sign in →
                </Link>
              </p>
            </form>
          </div>
        )}
      </main>

      <footer className="max-w-5xl w-full mx-auto px-4 sm:px-6 pb-6 text-center text-xs font-bold text-slate-600">
        InfoClick • Powered by Clerk Authentication
      </footer>
    </div>
  );
};
