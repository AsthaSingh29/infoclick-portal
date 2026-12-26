import React from 'react';
import {
  BadgeCheck,
  Building2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { DEPARTMENTS } from '../data/seedData';

interface DepartmentModalProps {
  open: boolean;
  departmentName: string;
  onClose: () => void;
}

export const DepartmentModal: React.FC<DepartmentModalProps> = ({
  open,
  departmentName,
  onClose,
}) => {
  if (!open) return null;

  const dept = DEPARTMENTS[departmentName] ?? {
    name: departmentName,
    head: 'Authorized Department Head',
    email: 'academics@college.edu.in',
    phone: '+91 20 2564 8100',
    office: 'Administrative Block',
    hours: 'Mon – Fri, 10:00 AM – 4:30 PM',
    portalId: 'AUTH-GEN-00',
    description:
      'Authorized college authority verified to publish official academic notices on InfoClick.',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="neo-card rounded-3xl w-full max-w-lg overflow-hidden bg-white">
        <div className="flex items-start justify-between gap-4 px-6 py-5 bg-emerald-300 border-b-2 border-[#0F172A]">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_#0F172A] flex items-center justify-center text-[#0F172A] shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0F172A]">
                <BadgeCheck className="w-4 h-4 text-emerald-800" />
                Verified Issuing Authority
              </div>
              <h3 className="font-display text-lg font-bold text-[#0F172A] mt-0.5 leading-tight">
                {dept.name}
              </h3>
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

        <div className="p-6 space-y-4">
          <p className="text-sm font-medium text-slate-700 leading-relaxed">{dept.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-yellow-100 border-2 border-[#0F172A]">
              <User className="w-4 h-4 text-[#0F172A] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wide">
                  Authorized Head
                </p>
                <p className="text-xs font-extrabold text-[#0F172A] mt-0.5">{dept.head}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-cyan-100 border-2 border-[#0F172A]">
              <ShieldCheck className="w-4 h-4 text-[#0F172A] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wide">
                  Authority ID
                </p>
                <p className="text-xs font-extrabold text-[#0F172A] mt-0.5 font-mono">
                  {dept.portalId}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border-2 border-[#0F172A]">
              <Mail className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wide">
                  Official Email
                </p>
                <p className="text-xs font-bold text-[#0F172A] mt-0.5 break-all">{dept.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-slate-50 border-2 border-[#0F172A]">
              <Phone className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wide">
                  Desk Contact
                </p>
                <p className="text-xs font-bold text-[#0F172A] mt-0.5">{dept.phone}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 p-3.5 rounded-2xl bg-white border-2 border-[#0F172A]">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{dept.office}</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <Clock className="w-4 h-4 text-slate-500 shrink-0" />
              <span>{dept.hours}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full neo-btn py-2.5 text-sm font-extrabold bg-[#2563EB] text-white rounded-xl"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
