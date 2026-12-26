import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, MinusCircle, RotateCcw, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuthInfo } from '../context/AuthContext';

interface AboutPrototypeModalProps {
  open: boolean;
  onClose: () => void;
}

export const AboutPrototypeModal: React.FC<AboutPrototypeModalProps> = ({ open, onClose }) => {
  const { resetDemoData } = useApp();
  const { isClerkConfigured } = useAuthInfo();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="neo-card rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
        <div className="sticky top-0 flex items-start justify-between gap-4 px-6 py-5 bg-yellow-300 border-b-2 border-[#0F172A]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_#0F172A] text-[#0F172A] flex items-center justify-center shrink-0">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                InfoClick Prototype Scope
              </h3>
              <p className="text-xs font-extrabold text-[#0F172A]/75 mt-0.5">
                Neo-Pop Light Theme • Clerk Authentication + Simulated Academic Data
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl border-2 border-[#0F172A] bg-white hover:bg-slate-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-sm">
          <div className="p-4 rounded-2xl bg-cyan-100 border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A]">
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#0F172A] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              Authentication Status
            </p>
            <p className="mt-1.5 text-xs font-semibold text-[#0F172A]/90 leading-relaxed">
              {isClerkConfigured
                ? 'Clerk Authentication is ACTIVE using your VITE_CLERK_PUBLISHABLE_KEY.'
                : 'Clerk Authentication integration is wired and ready! Add VITE_CLERK_PUBLISHABLE_KEY to .env.local to switch from Local Preview Sign-In to live Clerk login, SSO, and user management.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border-2 border-[#0F172A] bg-emerald-100">
              <p className="text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-2.5">
                Included in Prototype
              </p>
              <ul className="space-y-2 text-xs font-semibold text-[#0F172A]">
                {[
                  'Clerk login / signup / protected routes',
                  'Bold multi-color Neo-Brutalist Bento UI',
                  'Five complete interactive screens',
                  'Student & Admin/Faculty role switcher',
                  'Search, filters, sorting & archive',
                  'Academic calendar & saved reminders',
                  'Conflicting-notice warning & recovery flow',
                  'LocalStorage persistence + confetti feedback',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl border-2 border-[#0F172A] bg-slate-100">
              <p className="text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-2.5">
                Simulated / Out of Scope
              </p>
              <ul className="space-y-2 text-xs font-semibold text-slate-700">
                {[
                  'Real college database integration',
                  'SMS, email, or WhatsApp push alerts',
                  'Live sync with external college ERPs',
                  'Multi-level approval workflows',
                  'Server-side notice storage',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <MinusCircle className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-2xl border-2 border-[#0F172A] bg-stripes-alert">
            <p className="text-xs font-extrabold text-[#0F172A]">
              Quick Link: Conflicting Notice Recovery Demo
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                to="/notices/IC-2026-001"
                onClick={onClose}
                className="neo-btn px-3 py-1.5 text-xs font-extrabold rounded-xl bg-rose-500 text-white"
              >
                Open Outdated Notice
              </Link>
              <Link
                to="/notices/IC-2026-010"
                onClick={onClose}
                className="neo-btn px-3 py-1.5 text-xs font-extrabold rounded-xl bg-white text-[#0F172A]"
              >
                Open Revised Schedule
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t-2 border-slate-100">
            <button
              onClick={() => {
                resetDemoData();
                onClose();
              }}
              className="neo-btn inline-flex items-center gap-1.5 px-3 py-2 text-xs font-extrabold text-[#0F172A] bg-rose-200 rounded-xl"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Sample Data
            </button>
            <button
              onClick={onClose}
              className="neo-btn px-5 py-2 text-sm font-extrabold bg-emerald-400 text-[#0F172A] rounded-xl"
            >
              Awesome!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
