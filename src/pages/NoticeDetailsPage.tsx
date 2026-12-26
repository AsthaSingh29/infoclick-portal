import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Building2,
  CalendarDays,
  CheckCircle2,
  FileText,
  History,
  Info,
  Printer,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDate, formatShortDate } from '../utils/dateUtils';
import { getCategoryMeta, PriorityBadge, StatusBadge } from '../components/Badges';
import { DepartmentModal } from '../components/DepartmentModal';

export const NoticeDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getNoticeById, isNoticeSaved, toggleSaveNotice, addToast } = useApp();

  const [deptModalOpen, setDeptModalOpen] = useState(false);
  const [showVersionCompare, setShowVersionCompare] = useState(false);

  const notice = id ? getNoticeById(id) : undefined;

  if (!notice) {
    return (
      <div className="neo-card rounded-3xl p-12 text-center bg-white">
        <div className="w-14 h-14 rounded-2xl bg-yellow-300 border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] flex items-center justify-center mx-auto">
          <FileText className="w-7 h-7 text-[#0F172A]" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-[#0F172A]">Notice Not Found</h1>
        <p className="mt-1.5 text-sm font-semibold text-slate-600">
          The requested notice ({id}) could not be found in the current archive.
        </p>
        <Link
          to="/notices"
          className="mt-6 inline-flex neo-btn px-5 py-2.5 text-sm font-extrabold bg-[#2563EB] text-white rounded-xl"
        >
          Back to Notices
        </Link>
      </div>
    );
  }

  const saved = isNoticeSaved(notice.id);
  const latestNotice = notice.supersededById ? getNoticeById(notice.supersededById) : undefined;
  const previousNotice = notice.supersedesId ? getNoticeById(notice.supersedesId) : undefined;
  const isOutdated = notice.status === 'Outdated';
  const meta = getCategoryMeta(notice.category);

  const handlePrint = () => {
    addToast({
      type: 'info',
      title: 'Opening Print Preview',
      message: `Prepared printable view for ${notice.id}.`,
    });
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <button
          onClick={() => navigate('/notices')}
          className="neo-btn px-4 py-2 rounded-xl bg-white text-[#0F172A] text-sm font-extrabold flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Notices
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => toggleSaveNotice(notice.id)}
            className={`neo-btn px-4 py-2 rounded-xl text-sm font-extrabold flex items-center gap-2 ${
              saved ? 'bg-yellow-300 text-[#0F172A]' : 'bg-white text-[#0F172A]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-[#0F172A]' : ''}`} />
            {saved ? 'Saved!' : 'Save Notice'}
          </button>

          <button
            onClick={handlePrint}
            className="neo-btn px-4 py-2 rounded-xl bg-white text-[#0F172A] text-sm font-extrabold flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>

      {/* LOUD CONFLICTING / OUTDATED NOTICE RECOVERY PANEL */}
      {isOutdated && (
        <section
          className="neo-card neo-card-coral bg-stripes-alert rounded-3xl p-6 space-y-4"
          role="alert"
        >
          <div className="flex flex-col sm:flex-row sm:items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-rose-500 text-white border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <div className="space-y-1.5 flex-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-rose-500 text-white border-2 border-[#0F172A] text-[11px] font-extrabold uppercase tracking-wide">
                Outdated Version Warning
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                An updated version of this notice is available.
              </h2>
              <p className="text-sm font-semibold text-slate-800">
                Please refer to the latest verified announcement instead of the previous version.
              </p>
              {notice.conflictContext && (
                <p className="mt-1 text-xs font-semibold text-[#0F172A] bg-white/85 border-2 border-[#0F172A] rounded-xl px-3.5 py-2">
                  <strong>Why you may have seen this:</strong> {notice.conflictContext}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1 no-print">
            {latestNotice && (
              <Link
                to={`/notices/${latestNotice.id}`}
                className="neo-btn px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-extrabold flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                View Latest Notice
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            <button
              onClick={() => setShowVersionCompare((prev) => !prev)}
              className="neo-btn px-4 py-2.5 rounded-xl bg-white text-[#0F172A] text-sm font-extrabold flex items-center gap-2"
            >
              <History className="w-4 h-4" />
              {showVersionCompare ? 'Hide Comparison' : 'View Previous Version'}
            </button>
            <button
              onClick={() => setDeptModalOpen(true)}
              className="neo-btn px-4 py-2.5 rounded-xl bg-white text-[#0F172A] text-sm font-extrabold flex items-center gap-2"
            >
              <Building2 className="w-4 h-4" />
              Check Issuing Department
            </button>
            <Link
              to="/notices"
              className="neo-btn px-4 py-2.5 rounded-xl bg-yellow-300 text-[#0F172A] text-sm font-extrabold"
            >
              Return to Notices
            </Link>
          </div>

          {showVersionCompare && latestNotice && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t-2 border-[#0F172A]/20">
              <div className="bg-white rounded-2xl border-2 border-[#0F172A] p-4">
                <span className="inline-block px-2 py-0.5 rounded-full bg-amber-300 border border-[#0F172A] text-[10px] font-extrabold uppercase mb-2">
                  Previous Version • {notice.id}
                </span>
                <p className="font-display text-base font-bold text-[#0F172A]">{notice.title}</p>
                <p className="text-xs font-semibold text-slate-600 mt-1">
                  Published: {formatDate(notice.publicationDate)}
                </p>
                {notice.scheduleRows && (
                  <p className="mt-2 text-xs font-extrabold text-rose-600">
                    Old Start: {notice.scheduleRows[0].date} • {notice.scheduleRows[0].venue}
                  </p>
                )}
              </div>

              <div className="bg-emerald-100 rounded-2xl border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] p-4">
                <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-400 border border-[#0F172A] text-[10px] font-extrabold uppercase mb-2">
                  Latest Verified • {latestNotice.id}
                </span>
                <p className="font-display text-base font-bold text-[#0F172A]">
                  {latestNotice.title}
                </p>
                <p className="text-xs font-semibold text-slate-700 mt-1">
                  Published: {formatDate(latestNotice.publicationDate)}
                </p>
                {latestNotice.scheduleRows && (
                  <p className="mt-2 text-xs font-extrabold text-emerald-800">
                    Revised Start: {latestNotice.scheduleRows[0].date} •{' '}
                    {latestNotice.scheduleRows[0].venue}
                  </p>
                )}
                <Link
                  to={`/notices/${latestNotice.id}`}
                  className="mt-2 inline-block text-xs font-extrabold text-[#2563EB] hover:underline"
                >
                  Open Revised Notice →
                </Link>
              </div>
            </div>
          )}
        </section>
      )}

      {/* VERIFIED MINT PANEL */}
      {(notice.status === 'Verified' || notice.status === 'Updated') && (
        <section className="neo-card neo-card-mint bg-emerald-200 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-500 text-white border-2 border-[#0F172A] shadow-[2px_2px_0px_#0F172A] shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A] flex flex-wrap items-center gap-2">
                Verified Announcement
                {notice.status === 'Updated' && (
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-300 border-2 border-[#0F172A] text-[10px] font-extrabold uppercase">
                    Updated & Verified
                  </span>
                )}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#0F172A]/85 mt-0.5">
                This notice has been published by an authorized college authority ({notice.issuedBy}
                ).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 no-print">
            {previousNotice && (
              <Link
                to={`/notices/${previousNotice.id}`}
                className="neo-btn px-3.5 py-2 rounded-xl bg-white text-[#0F172A] text-xs font-extrabold flex items-center gap-1.5"
              >
                <History className="w-3.5 h-3.5" />
                View Previous Version
              </Link>
            )}
            <button
              onClick={() => setDeptModalOpen(true)}
              className="neo-btn px-3.5 py-2 rounded-xl bg-yellow-300 text-[#0F172A] text-xs font-extrabold flex items-center gap-1.5"
            >
              <UserCheck className="w-3.5 h-3.5" />
              Check Authority
            </button>
          </div>
        </section>
      )}

      {/* FULL NOTICE DOCUMENT */}
      <article className="neo-card rounded-3xl overflow-hidden bg-white">
        <div className={`${meta.bg} p-6 sm:p-8 border-b-2 border-[#0F172A] ${meta.headerText}`}>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-lg bg-white text-[#0F172A] border-2 border-[#0F172A] text-xs font-mono font-extrabold">
              {notice.id}
            </span>
            <PriorityBadge priority={notice.priority} size="md" />
            <StatusBadge status={notice.status} size="md" />
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
            {notice.title}
          </h1>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 border-2 border-[#0F172A] text-xs">
            <div>
              <span className="block text-slate-500 font-extrabold uppercase mb-1">Issued By</span>
              <span className="font-extrabold text-[#0F172A]">{notice.issuedBy}</span>
            </div>
            <div>
              <span className="block text-slate-500 font-extrabold uppercase mb-1">Published</span>
              <span className="font-extrabold text-[#0F172A]">
                {formatDate(notice.publicationDate)}
              </span>
            </div>
            <div>
              <span className="block text-slate-500 font-extrabold uppercase mb-1">
                Last Updated
              </span>
              <span className="font-extrabold text-[#0F172A]">
                {formatDate(notice.lastUpdatedDate)}
              </span>
            </div>
            <div>
              <span className="block text-slate-500 font-extrabold uppercase mb-1">
                Valid Until
              </span>
              <span className="font-extrabold text-[#0F172A]">{formatDate(notice.validUntil)}</span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h2 className="font-display text-sm font-bold text-[#0F172A] uppercase tracking-wider">
              Notice Details
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium whitespace-pre-line">
              {notice.description}
            </p>
          </div>

          {/* Student Action Note */}
          {notice.actionNote && (
            <div className="p-4 rounded-2xl bg-yellow-100 border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] flex items-start gap-2.5 text-sm font-bold text-[#0F172A]">
              <Info className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{notice.actionNote}</span>
            </div>
          )}

          {/* Examination Timetable */}
          {notice.scheduleRows && notice.scheduleRows.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-sm font-bold text-[#0F172A] uppercase tracking-wider">
                  {isOutdated ? 'Outdated Schedule (Do Not Follow)' : 'Examination Schedule'}
                </h2>
                {isOutdated && (
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-white border-2 border-[#0F172A] text-[10px] font-extrabold uppercase">
                    Superseded
                  </span>
                )}
              </div>

              <div className="overflow-x-auto rounded-2xl border-2 border-[#0F172A]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-yellow-300 border-b-2 border-[#0F172A] text-[#0F172A] text-[11px] font-extrabold uppercase">
                      <th className="py-3 px-4">Code</th>
                      <th className="py-3 px-4">Subject</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Time</th>
                      <th className="py-3 px-4">Venue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-slate-100">
                    {notice.scheduleRows.map((row) => (
                      <tr
                        key={row.code}
                        className={
                          isOutdated
                            ? 'bg-amber-50 text-slate-500 line-through'
                            : 'bg-white hover:bg-cyan-50/60'
                        }
                      >
                        <td className="py-3 px-4 font-mono font-extrabold text-[#0F172A]">
                          {row.code}
                        </td>
                        <td className="py-3 px-4 font-bold text-[#0F172A]">{row.subject}</td>
                        <td className="py-3 px-4 font-extrabold whitespace-nowrap text-[#0F172A]">
                          {row.date}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap font-semibold text-slate-600">
                          {row.time}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap font-semibold text-slate-600">
                          {row.venue}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Change Summary */}
          {notice.changeSummary && notice.changeSummary.length > 0 && (
            <div className="p-5 rounded-2xl bg-yellow-100 border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] space-y-3">
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                Key Changes vs Previous Notice ({previousNotice?.id ?? 'Previous'})
              </h3>
              <ul className="space-y-2">
                {notice.changeSummary.map((item) => (
                  <li
                    key={item.field}
                    className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs sm:text-sm font-bold bg-white border-2 border-[#0F172A] rounded-xl px-3.5 py-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 hidden sm:block" />
                    <span className="text-[#0F172A] sm:w-44 shrink-0">{item.field}:</span>
                    <span className="text-rose-600 line-through font-semibold">
                      {item.previous}
                    </span>
                    <span className="text-emerald-700 font-extrabold sm:ml-auto">
                      → {item.revised}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Footer Source & Calendar Link */}
          <div className="pt-4 border-t-2 border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-600">
            <span>
              <strong>Source:</strong> {notice.source} • <strong>Publisher:</strong>{' '}
              {notice.publisherName} ({formatShortDate(notice.lastUpdatedDate)})
            </span>
            <Link
              to="/calendar"
              className="neo-btn px-4 py-2 rounded-xl bg-emerald-300 text-[#0F172A] flex items-center gap-1.5 no-print font-extrabold"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              Open Academic Calendar
            </Link>
          </div>
        </div>
      </article>

      <DepartmentModal
        open={deptModalOpen}
        departmentName={notice.issuedBy}
        onClose={() => setDeptModalOpen(false)}
      />
    </div>
  );
};
