import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { UserButton } from '@clerk/clerk-react';
import {
  Bookmark,
  CalendarDays,
  ChevronDown,
  FileText,
  GraduationCap,
  Info,
  LayoutDashboard,
  LogOut,
  Menu,
  RefreshCw,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuthInfo } from '../context/AuthContext';
import { appPath, clerkNeoAppearance } from '../config/clerkConfig';
import { AboutPrototypeModal } from './AboutPrototypeModal';
import { ToastContainer } from './ToastContainer';
import { ConfettiBurst } from './ConfettiBurst';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { role, setRole, savedNoticeIds, resetDemoData, confettiActive } = useApp();
  const { user, isClerkConfigured, signOut } = useAuthInfo();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSwitchRole = (targetRole: 'student' | 'admin') => {
    if (role !== targetRole) {
      setRole(targetRole);
      if (targetRole === 'admin') {
        navigate('/admin');
      } else if (location.pathname === '/admin') {
        navigate('/dashboard');
      }
    } else if (targetRole === 'admin' && location.pathname !== '/admin') {
      navigate('/admin');
    } else if (targetRole === 'student' && location.pathname === '/admin') {
      navigate('/dashboard');
    }
  };

  const handleSignOut = async () => {
    await signOut();
    if (!isClerkConfigured) {
      navigate('/login');
    }
  };

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, activeBg: 'bg-yellow-300' },
    { to: '/notices', label: 'Notices', icon: FileText, activeBg: 'bg-cyan-300' },
    { to: '/calendar', label: 'Calendar', icon: CalendarDays, activeBg: 'bg-emerald-300' },
    {
      to: '/saved',
      label: 'Saved',
      icon: Bookmark,
      activeBg: 'bg-pink-300',
      badge: savedNoticeIds.length > 0 ? savedNoticeIds.length : undefined,
    },
  ];

  if (role === 'admin') {
    navItems.push({ to: '/admin', label: 'Admin', icon: ShieldCheck, activeBg: 'bg-violet-300' });
  }

  const initials = (user?.fullName || 'IC')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative min-h-screen flex flex-col">
      <ConfettiBurst active={confettiActive} />

      {/* PLAYFUL FLOATING GEOMETRIC BACKGROUND BLOBS */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none no-print">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-yellow-300/35 blur-3xl animate-blob" />
        <div className="absolute top-1/4 -right-24 w-96 h-96 rounded-full bg-pink-300/30 blur-3xl animate-blob-slow" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-cyan-300/30 blur-3xl animate-blob" />
        <div className="absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-violet-300/30 blur-3xl animate-blob-slow" />
      </div>

      {/* STICKY NEO-POP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 no-print bg-[#FFFDF7]/92 backdrop-blur-md border-b-2 border-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          {/* Colorful Geometric Logo */}
          <Link to="/dashboard" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#06B6D4] to-[#10B981] border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] flex items-center justify-center text-white group-hover:-rotate-6 transition-transform">
              <Zap className="w-6 h-6" strokeWidth={2.6} />
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-yellow-300 border-2 border-[#0F172A] animate-pulse-soft" />
            </div>
            <div className="text-left leading-none">
              <span className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                Info<span className="text-[#2563EB]">Click</span>
              </span>
              <span className="hidden xl:block text-[10px] font-extrabold text-slate-600 uppercase tracking-wider mt-0.5">
                All Your College Updates. One Click Away.
              </span>
            </div>
          </Link>

          {/* Desktop Animated Pill Nav Tabs */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main navigation">
            {navItems.map(({ to, label, icon: Icon, activeBg, badge }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 border-2 transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? `${activeBg} border-[#0F172A] shadow-[3px_3px_0px_#0F172A] -translate-y-0.5 text-[#0F172A]`
                      : 'bg-white border-transparent text-slate-700 hover:border-[#0F172A] hover:bg-slate-50'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
                {badge !== undefined && (
                  <span className="ml-0.5 px-1.5 py-0.5 text-[10px] font-extrabold rounded-md bg-[#0F172A] text-white leading-none">
                    {badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls: Sliding Role Switcher + Clerk UserButton / Preview Profile */}
          <div className="flex items-center gap-2.5">
            {/* Playful Neo-Pop Role Switcher */}
            <div
              className="relative hidden sm:flex items-center bg-white border-2 border-[#0F172A] rounded-full p-1 shadow-[3px_3px_0px_#0F172A]"
              role="group"
              aria-label="Switch user role"
            >
              <div
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full border-2 border-[#0F172A] transition-transform duration-300 ease-out ${
                  role === 'admin'
                    ? 'translate-x-[calc(100%+2px)] bg-violet-400'
                    : 'translate-x-0 bg-yellow-300'
                }`}
              />
              <button
                onClick={() => handleSwitchRole('student')}
                className="relative z-10 px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 text-[#0F172A]"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Student</span>
              </button>
              <button
                onClick={() => handleSwitchRole('admin')}
                className="relative z-10 px-3 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 text-[#0F172A]"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            </div>

            {/* Real Clerk UserButton when Clerk is configured */}
            {isClerkConfigured ? (
              <div className="flex items-center gap-2">
                <UserButton
                  afterSignOutUrl={appPath('/login')}
                  appearance={clerkNeoAppearance}
                />
              </div>
            ) : (
              /* Preview Profile Dropdown when Clerk key is not configured yet */
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen((v) => !v)}
                  className="flex items-center gap-1.5 p-1 pr-2 rounded-full border-2 border-[#0F172A] bg-white shadow-[2px_2px_0px_#0F172A] hover:-translate-y-0.5 transition-transform"
                  aria-label="Open profile menu"
                >
                  <div
                    className={`w-7 h-7 rounded-full border-2 border-[#0F172A] flex items-center justify-center text-[11px] font-extrabold ${
                      role === 'admin' ? 'bg-violet-300 text-[#0F172A]' : 'bg-yellow-300 text-[#0F172A]'
                    }`}
                  >
                    {initials}
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-[#0F172A]" />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2.5 w-64 neo-card rounded-2xl py-2 z-50 bg-white overflow-hidden">
                    <div className="px-4 py-3 bg-yellow-100 border-b-2 border-[#0F172A]">
                      <p className="text-xs font-extrabold text-[#0F172A] truncate">
                        {user?.fullName || 'Student'}
                      </p>
                      <p className="text-[11px] font-semibold text-slate-600 truncate">
                        {user?.email}
                      </p>
                      <span className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-white border border-[#0F172A] text-[#0F172A]">
                        Local Preview • Clerk Ready
                      </span>
                    </div>

                    <div className="p-1.5 space-y-0.5">
                      <button
                        onClick={() => {
                          setProfileOpen(false);
                          setAboutOpen(true);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-extrabold text-[#0F172A] hover:bg-cyan-100 flex items-center gap-2"
                      >
                        <Info className="w-3.5 h-3.5" />
                        About Prototype & Clerk Setup
                      </button>

                      <button
                        onClick={() => {
                          setProfileOpen(false);
                          resetDemoData();
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-extrabold text-[#0F172A] hover:bg-yellow-100 flex items-center gap-2"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Reset Demo Data
                      </button>

                      <button
                        onClick={handleSignOut}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs font-extrabold text-rose-600 hover:bg-rose-100 flex items-center gap-2"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden neo-btn p-2 rounded-xl bg-yellow-300 text-[#0F172A]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t-2 border-[#0F172A] bg-white px-4 py-3 space-y-2 animate-fade-in">
            {navItems.map(({ to, label, icon: Icon, activeBg, badge }) => (
              <NavLink
                key={to}
                to={to}
                className={`w-full neo-btn px-4 py-2.5 rounded-xl text-sm font-extrabold flex items-center justify-between ${activeBg} text-[#0F172A]`}
              >
                <span className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  {label}
                </span>
                {badge !== undefined && (
                  <span className="px-2 py-0.5 text-xs rounded-md bg-[#0F172A] text-white">
                    {badge}
                  </span>
                )}
              </NavLink>
            ))}

            <div className="pt-2 flex items-center justify-between gap-2">
              <button
                onClick={() => handleSwitchRole('student')}
                className={`flex-1 neo-btn py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                  role === 'student' ? 'bg-yellow-300' : 'bg-white'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" /> Student
              </button>
              <button
                onClick={() => handleSwitchRole('admin')}
                className={`flex-1 neo-btn py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 ${
                  role === 'admin' ? 'bg-violet-300' : 'bg-white'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Admin
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="no-print border-t-2 border-[#0F172A] bg-white py-5 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-slate-600">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-yellow-300 border-2 border-[#0F172A] text-[#0F172A] font-extrabold">
              InfoClick
            </span>
            <span>All Your College Updates. One Click Away.</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-200 border border-[#0F172A] text-[#0F172A] text-[10px] font-extrabold">
              {isClerkConfigured ? 'Clerk Auth Live' : 'Clerk Ready • Preview Mode'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setAboutOpen(true)}
              className="text-[#2563EB] hover:underline flex items-center gap-1 font-extrabold"
            >
              <Info className="w-3.5 h-3.5" /> Prototype Info
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={resetDemoData}
              className="text-[#0F172A] hover:underline flex items-center gap-1 font-extrabold"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reset Demo Data
            </button>
          </div>
        </div>
      </footer>

      <AboutPrototypeModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
      <ToastContainer />
    </div>
  );
};
