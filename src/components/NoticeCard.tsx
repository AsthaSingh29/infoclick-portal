import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Bookmark, Building2, Calendar } from 'lucide-react';
import { Notice } from '../types';
import { useApp } from '../context/AppContext';
import { formatShortDate } from '../utils/dateUtils';
import { getCategoryMeta, PriorityBadge, StatusBadge } from './Badges';

interface NoticeCardProps {
  notice: Notice;
  compact?: boolean;
}

export const NoticeCard: React.FC<NoticeCardProps> = ({ notice, compact = false }) => {
  const { isNoticeSaved, toggleSaveNotice } = useApp();
  const saved = isNoticeSaved(notice.id);
  const isOutdated = notice.status === 'Outdated';
  const meta = getCategoryMeta(notice.category);

  return (
    <article
      className={`neo-card neo-card-hover rounded-3xl overflow-hidden flex flex-col justify-between ${
        isOutdated ? 'bg-amber-50' : 'bg-white'
      }`}
    >
      {/* Bold Color Category Header Strip */}
      <div
        className={`${meta.bg} px-4 py-2.5 border-b-2 border-[#0F172A] flex items-center justify-between gap-2`}
      >
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider ${meta.headerText}`}
        >
          {meta.icon}
          {notice.category}
        </span>

        <button
          onClick={() => toggleSaveNotice(notice.id)}
          className={`p-1.5 rounded-lg border-2 border-[#0F172A] transition-transform hover:scale-110 ${
            saved ? 'bg-yellow-300 text-[#0F172A]' : 'bg-white text-[#0F172A]'
          }`}
          title={saved ? 'Remove bookmark' : 'Save notice'}
          aria-label={saved ? 'Remove bookmark' : 'Save notice'}
        >
          <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-[#0F172A]' : ''}`} />
        </button>
      </div>

      {isOutdated && notice.supersededById && (
        <div className="flex items-center justify-between gap-2 px-4 py-2 bg-stripes-alert border-b-2 border-[#0F172A]">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#0F172A]">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
            Updated version available!
          </span>
          <Link
            to={`/notices/${notice.supersededById}`}
            className="text-[11px] font-extrabold text-[#2563EB] hover:underline whitespace-nowrap"
          >
            View Latest →
          </Link>
        </div>
      )}

      <div className={`flex flex-col flex-1 justify-between ${compact ? 'p-4' : 'p-5'}`}>
        <div>
          <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
            <StatusBadge status={notice.status} />
            <PriorityBadge priority={notice.priority} />
            <span className="ml-auto font-mono text-[10px] font-extrabold text-slate-500">
              {notice.id}
            </span>
          </div>

          <Link to={`/notices/${notice.id}`} className="block group">
            <h3 className="font-display text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors leading-snug line-clamp-2">
              {notice.title}
            </h3>
          </Link>

          <p className="mt-2 text-xs sm:text-sm font-medium text-slate-600 leading-relaxed line-clamp-2">
            {notice.shortDescription}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t-2 border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatShortDate(notice.publicationDate)}
            </span>
            {!compact && (
              <span className="inline-flex items-center gap-1 truncate max-w-[180px]">
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{notice.issuedBy}</span>
              </span>
            )}
          </div>

          <Link
            to={`/notices/${notice.id}`}
            className="inline-flex items-center gap-1 text-[#2563EB] hover:underline ml-auto"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
