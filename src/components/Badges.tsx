import React from 'react';
import {
  AlertTriangle,
  Archive,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  ClipboardList,
  RefreshCw,
  Sparkles,
  Sun,
  Wrench,
} from 'lucide-react';
import { EventCategory, NoticeCategory, NoticePriority, NoticeStatus } from '../types';

export interface CategoryMeta {
  bg: string;
  headerText: string;
  soft: string;
  text: string;
  dot: string;
  shadow: string;
  icon: React.ReactNode;
}

export function getCategoryMeta(category: NoticeCategory | EventCategory): CategoryMeta {
  switch (category) {
    case 'Examination':
      return {
        bg: 'bg-rose-500',
        headerText: 'text-white',
        soft: 'bg-rose-100',
        text: 'text-rose-800',
        dot: 'bg-rose-500',
        shadow: 'neo-card-coral',
        icon: <BookOpen className="w-3 h-3" />,
      };
    case 'Assignment':
      return {
        bg: 'bg-violet-500',
        headerText: 'text-white',
        soft: 'bg-violet-100',
        text: 'text-violet-800',
        dot: 'bg-violet-500',
        shadow: 'neo-card-violet',
        icon: <ClipboardList className="w-3 h-3" />,
      };
    case 'Events':
      return {
        bg: 'bg-amber-400',
        headerText: 'text-[#0F172A]',
        soft: 'bg-amber-100',
        text: 'text-amber-900',
        dot: 'bg-amber-400',
        shadow: 'neo-card-amber',
        icon: <Sparkles className="w-3 h-3" />,
      };
    case 'Workshop':
      return {
        bg: 'bg-cyan-400',
        headerText: 'text-[#0F172A]',
        soft: 'bg-cyan-100',
        text: 'text-cyan-900',
        dot: 'bg-cyan-400',
        shadow: 'neo-card-blue',
        icon: <Wrench className="w-3 h-3" />,
      };
    case 'Holidays':
      return {
        bg: 'bg-emerald-500',
        headerText: 'text-white',
        soft: 'bg-emerald-100',
        text: 'text-emerald-900',
        dot: 'bg-emerald-500',
        shadow: 'neo-card-mint',
        icon: <Sun className="w-3 h-3" />,
      };
    default:
      return {
        bg: 'bg-blue-600',
        headerText: 'text-white',
        soft: 'bg-blue-100',
        text: 'text-blue-800',
        dot: 'bg-blue-600',
        shadow: 'neo-card-blue',
        icon: <CalendarDays className="w-3 h-3" />,
      };
  }
}

export const StatusBadge: React.FC<{ status: NoticeStatus; size?: 'sm' | 'md' }> = ({
  status,
  size = 'sm',
}) => {
  const sizing =
    size === 'md' ? 'px-2.5 py-1 text-xs gap-1.5' : 'px-2 py-0.5 text-[10px] gap-1';

  switch (status) {
    case 'Verified':
      return (
        <span
          className={`inline-flex items-center font-extrabold rounded-full bg-emerald-300 text-[#0F172A] border-2 border-[#0F172A] ${sizing}`}
        >
          <BadgeCheck className={size === 'md' ? 'w-3.5 h-3.5' : 'w-3 h-3'} />
          Verified
        </span>
      );
    case 'Updated':
      return (
        <span
          className={`inline-flex items-center font-extrabold rounded-full bg-cyan-300 text-[#0F172A] border-2 border-[#0F172A] ${sizing}`}
        >
          <RefreshCw className={size === 'md' ? 'w-3.5 h-3.5' : 'w-3 h-3'} />
          Updated
        </span>
      );
    case 'Outdated':
      return (
        <span
          className={`inline-flex items-center font-extrabold rounded-full bg-amber-300 text-[#0F172A] border-2 border-[#0F172A] ${sizing}`}
        >
          <AlertTriangle className={size === 'md' ? 'w-3.5 h-3.5' : 'w-3 h-3'} />
          Outdated
        </span>
      );
    case 'Archived':
      return (
        <span
          className={`inline-flex items-center font-extrabold rounded-full bg-slate-200 text-slate-700 border-2 border-[#0F172A] ${sizing}`}
        >
          <Archive className={size === 'md' ? 'w-3.5 h-3.5' : 'w-3 h-3'} />
          Archived
        </span>
      );
  }
};

export const PriorityBadge: React.FC<{ priority: NoticePriority; size?: 'sm' | 'md' }> = ({
  priority,
  size = 'sm',
}) => {
  const sizing = size === 'md' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[10px]';

  if (priority === 'High') {
    return (
      <span
        className={`inline-flex items-center gap-1 font-extrabold rounded-full bg-rose-500 text-white border-2 border-[#0F172A] ${sizing}`}
      >
        High
      </span>
    );
  }

  if (priority === 'Medium') {
    return (
      <span
        className={`inline-flex items-center gap-1 font-extrabold rounded-full bg-amber-400 text-[#0F172A] border-2 border-[#0F172A] ${sizing}`}
      >
        Medium
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 font-extrabold rounded-full bg-sky-300 text-[#0F172A] border-2 border-[#0F172A] ${sizing}`}
    >
      Low
    </span>
  );
};

export const CategoryBadge: React.FC<{
  category: NoticeCategory | EventCategory;
  size?: 'sm' | 'md';
}> = ({ category, size = 'sm' }) => {
  const sizing =
    size === 'md' ? 'px-2.5 py-1 text-xs gap-1.5' : 'px-2.5 py-0.5 text-[10px] gap-1';
  const meta = getCategoryMeta(category);

  return (
    <span
      className={`inline-flex items-center font-extrabold uppercase tracking-wide rounded-full border-2 border-[#0F172A] ${meta.bg} ${meta.headerText} ${sizing}`}
    >
      {meta.icon}
      {category}
    </span>
  );
};
