import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { SignIn } from '@clerk/clerk-react';
import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  KeyRound,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { appPath, clerkNeoAppearance, isClerkConfigured } from '../config/clerkConfig';
import { useAuthInfo } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export const LoginPage: React.FC = () => {
  const { previewSignIn, isSignedIn } = useAuthInfo();
  const { setRole } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = (location.state as { from?: string } | null)?.from || '/dashboard';

  const [fullName, setFullName] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav.sharma@college.edu.in');
  const [password, setPassword] = useState('demo1234');
  const [selectedRole, setSelectedRole] = useState<'student' | 'admin'>('student');
  const [error, setError] = useState('');

  if (isSignedIn) {
    return <Navigate to={redirectPath} replace />;
  }

  const handlePreviewLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid college email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    setError('');
    previewSignIn({ fullName, email, role: selectedRole });
    setRole(selectedRole);
    navigate(selectedRole === 'admin' ? '/admin' : redirectPath, { replace: true });
  };

  return (
    <div className="relative min-h-screen bg-dot-grid flex flex-col justify-between overflow-hidden">
      {/* Floating color blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-yellow-300/40 blur-3xl animate-blob" />
        <div className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-pink-300/35 blur-3xl animate-blob-slow" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-cyan-300/35 blur-3xl animate-blob" />
      </div>

      {/* Simple Top Brand Bar */}
      <header className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#06B6D4] to-[#10B981] border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] flex items-center justify-center text-white">
            <Zap className="w-6 h-6" strokeWidth={2.6} />
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-yellow-300 border-2 border-[#0F172A] animate-pulse-soft" />
          </div>
          <div className="leading-none">
            <span className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
              Info<span className="text-[#2563EB]">Click</span>
            </span>
            <p className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wider mt-0.5">
              Unified Academic Portal
            </p>
          </div>
        </div>

        <span
          className={`px-3 py-1 rounded-full border-2 border-[#0F172A] text-xs font-extrabold shadow-[2px_2px_0px_#0F172A] ${
            isClerkConfigured ? 'bg-emerald-300 text-[#0F172A]' : 'bg-yellow-300 text-[#0F172A]'
          }`}
        >
          {isClerkConfigured ? 'Clerk Auth Connected' : 'Clerk Ready • Setup Needed'}
        </span>
      </header>

      {/* Main Split Content */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center flex-1">
        {/* Left Hero Pitch */}
        <section className="lg:col-span-6 space-y-6 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-300 border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] text-xs font-extrabold uppercase tracking-wide">
            <ShieldCheck className="w-4 h-4" />
            Secured with Clerk Authentication
          </div>

          <h1 className="font-display text-4xl sm:text-5xl xl:text-[54px] font-bold text-[#0F172A] leading-[1.06] tracking-tight">
            All Your College Updates.{' '}
            <span className="inline-block px-2.5 bg-cyan-300 border-2 border-[#0F172A] shadow-[4px_4px_0px_#0F172A] rounded-2xl -rotate-1">
              One Click
            </span>{' '}
            Away.
          </h1>

          <p className="text-base sm:text-lg font-semibold text-slate-700 leading-relaxed max-w-xl">
            Ditch scattered WhatsApp forwards and outdated screenshots. Access verified exam
            timetables, assignment deadlines, calendars, and conflict alerts from one bold,
            centralized hub.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
            <div className="neo-card rounded-2xl p-4 bg-emerald-200">
              <CheckCircle2 className="w-5 h-5 text-[#0F172A] mb-2" />
              <p className="font-display text-sm font-bold text-[#0F172A]">Verified Only</p>
              <p className="text-[11px] font-semibold text-[#0F172A]/80 mt-0.5">
                Direct from authorized faculty & HODs.
              </p>
            </div>
            <div className="neo-card rounded-2xl p-4 bg-rose-200">
              <AlertTriangle className="w-5 h-5 text-[#0F172A] mb-2" />
              <p className="font-display text-sm font-bold text-[#0F172A]">Conflict Shield</p>
              <p className="text-[11px] font-semibold text-[#0F172A]/80 mt-0.5">
                Spots outdated exam schedules instantly.
              </p>
            </div>
            <div className="neo-card rounded-2xl p-4 bg-violet-200">
              <BellRing className="w-5 h-5 text-[#0F172A] mb-2" />
              <p className="font-display text-sm font-bold text-[#0F172A]">Smart Reminders</p>
              <p className="text-[11px] font-semibold text-[#0F172A]/80 mt-0.5">
                Pin deadlines & track every countdown.
              </p>
            </div>
          </div>
        </section>

        {/* Right Auth Panel: Real Clerk <SignIn /> OR Clerk Setup + Local Preview */}
        <section className="lg:col-span-6 flex flex-col items-center justify-center animate-fade-in">
          {isClerkConfigured ? (
            <div className="w-full max-w-[440px]">
              <SignIn
                routing="path"
                path={appPath('/login')}
                signUpUrl={appPath('/signup')}
                forceRedirectUrl={appPath('/dashboard')}
                appearance={clerkNeoAppearance}
              />
            </div>
          ) : (
            <div className="w-full max-w-md space-y-4">
              {/* Clerk Setup Notice */}
              <div className="neo-card rounded-2xl p-4 bg-cyan-100 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-[#0F172A]">
                    <KeyRound className="w-4 h-4" />
                    Enable Live Clerk Auth
                  </span>
                  <a
                    href="https://dashboard.clerk.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#2563EB] hover:underline"
                  >
                    Clerk Dashboard <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-xs font-semibold text-[#0F172A]/85 leading-relaxed">
                  Add your publishable key to <code className="px-1.5 py-0.5 bg-white border border-[#0F172A] rounded font-mono text-[11px]">.env.local</code> and restart Vite to activate Clerk’s live Sign-In, Google/SSO, and MFA widget:
                </p>
                <pre className="p-2.5 rounded-xl bg-[#0F172A] text-yellow-300 text-[11px] font-mono overflow-x-auto">
                  VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
                </pre>
              </div>

              {/* Interactive Preview Login Card */}
              <div className="neo-card rounded-3xl overflow-hidden bg-white">
                <div className="px-6 py-4 bg-gradient-to-r from-[#2563EB] via-[#8B5CF6] to-[#EC4899] border-b-2 border-[#0F172A] text-white">
                  <h2 className="font-display text-2xl font-bold">Sign in to InfoClick</h2>
                  <p className="text-xs font-semibold text-white/90 mt-0.5">
                    Local preview login while Clerk key is not configured
                  </p>
                </div>

                <form onSubmit={handlePreviewLogin} className="p-6 space-y-4">
                  {error && (
                    <div className="p-3 rounded-xl bg-rose-100 border-2 border-rose-500 text-rose-800 text-xs font-extrabold">
                      {error}
                    </div>
                  )}

                  {/* Role selector */}
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
                      Sign in as
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRole('student');
                          setFullName('Aarav Sharma');
                          setEmail('aarav.sharma@college.edu.in');
                        }}
                        className={`neo-btn py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                          selectedRole === 'student' ? 'bg-yellow-300 text-[#0F172A]' : 'bg-white text-[#0F172A]'
                        }`}
                      >
                        <GraduationCap className="w-4 h-4" /> Student
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRole('admin');
                          setFullName('Dr. Meera Kulkarni');
                          setEmail('hod.dca@college.edu.in');
                        }}
                        className={`neo-btn py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                          selectedRole === 'admin' ? 'bg-violet-300 text-[#0F172A]' : 'bg-white text-[#0F172A]'
                        }`}
                      >
                        <ShieldCheck className="w-4 h-4" /> Admin / Faculty
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wide text-[#0F172A] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-[#0F172A] text-sm font-semibold focus:bg-yellow-50 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wide text-[#0F172A] mb-1">
                      College Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-[#0F172A] text-sm font-semibold focus:bg-yellow-50 focus:outline-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full neo-btn py-3 rounded-xl bg-[#2563EB] text-white font-display font-bold text-sm flex items-center justify-center gap-2"
                  >
                    Enter InfoClick Portal
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-center text-xs font-semibold text-slate-600">
                    New student?{' '}
                    <Link to="/signup" className="text-[#2563EB] font-extrabold hover:underline">
                      Create an account →
                    </Link>
                  </p>
                </form>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-6 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600">
        <span>InfoClick • Design Thinking Prototype</span>
        <span>Protected by Clerk Authentication SDK (`@clerk/clerk-react`)</span>
      </footer>
    </div>
  );
};
