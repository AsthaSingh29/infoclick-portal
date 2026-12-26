import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Archive,
  Eye,
  FilePlus2,
  GraduationCap,
  Pencil,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { Notice, NoticeStatus } from '../types';
import { NoticeInput, useApp } from '../context/AppContext';
import { formatShortDate } from '../utils/dateUtils';
import { CategoryBadge, StatusBadge } from '../components/Badges';
import { NoticeFormModal } from '../components/NoticeFormModal';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { AnimatedCounter } from '../components/AnimatedCounter';

export const AdminDashboardPage: React.FC = () => {
  const { role, setRole, notices, publishNotice, updateNotice, archiveNotice, restoreNotice } =
    useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | NoticeStatus>('All');
  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit' | 'update'>('create');
  const [editingNotice, setEditingNotice] = useState<Notice | null>(null);
  const [archiveTarget, setArchiveTarget] = useState<Notice | null>(null);

  const stats = useMemo(
    () => ({
      total: notices.length,
      active: notices.filter((n) => n.status === 'Verified' || n.status === 'Updated').length,
      updated: notices.filter((n) => n.status === 'Updated').length,
      archived: notices.filter((n) => n.status === 'Archived' || n.status === 'Outdated').length,
    }),
    [notices]
  );

  const filteredNotices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notices
      .filter((n) => {
        if (statusFilter !== 'All' && n.status !== statusFilter) return false;
        if (q) {
          return (
            n.title.toLowerCase().includes(q) ||
            n.id.toLowerCase().includes(q) ||
            n.issuedBy.toLowerCase().includes(q) ||
            n.category.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort(
        (a, b) => b.lastUpdatedDate.localeCompare(a.lastUpdatedDate) || b.id.localeCompare(a.id)
      );
  }, [notices, searchQuery, statusFilter]);

  if (role !== 'admin') {
    return (
      <div className="max-w-lg mx-auto my-10 neo-card rounded-3xl p-8 text-center bg-white">
        <div className="w-14 h-14 rounded-2xl bg-violet-300 border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] flex items-center justify-center mx-auto">
          <ShieldCheck className="w-7 h-7 text-[#0F172A]" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-[#0F172A]">
          Admin / Faculty Console
        </h1>
        <p className="mt-2 text-sm font-semibold text-slate-600">
          You are currently browsing in <strong>Student Mode</strong>. Switch to Admin mode to
          publish, edit, update, and archive notices.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setRole('admin')}
            className="neo-btn px-5 py-2.5 text-sm font-extrabold rounded-xl bg-violet-400 text-[#0F172A] inline-flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            Switch to Admin Mode
          </button>
          <Link
            to="/dashboard"
            className="neo-btn px-4 py-2.5 text-sm font-extrabold rounded-xl bg-white text-[#0F172A]"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleFormSubmit = (data: NoticeInput, existingId?: string, markAsUpdated?: boolean) => {
    if (existingId) {
      updateNotice(existingId, data, markAsUpdated);
    } else {
      publishNotice(data);
    }
  };

  return (
    <div className="space-y-7 animate-fade-in">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-300 border-2 border-[#0F172A] text-xs font-extrabold uppercase mb-2 shadow-[2px_2px_0px_#0F172A]">
            <ShieldCheck className="w-3.5 h-3.5" /> Faculty Publishing Console
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
            Admin Notice Dashboard
          </h1>
          <p className="text-sm font-semibold text-slate-600 mt-1">
            Create, edit, update, or archive academic notices. Changes sync live to students!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setRole('student')}
            className="neo-btn inline-flex items-center gap-2 px-4 py-2.5 text-sm font-extrabold text-[#0F172A] bg-white rounded-xl"
          >
            <GraduationCap className="w-4 h-4" /> Preview Student
          </button>
          <button
            onClick={() => {
              setFormMode('create');
              setEditingNotice(null);
              setFormOpen(true);
            }}
            className="neo-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-extrabold text-[#0F172A] bg-emerald-400 rounded-xl"
          >
            <FilePlus2 className="w-4 h-4" /> Create New Notice
          </button>
        </div>
      </section>

      {/* 4 Bold Admin KPI Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Published', value: stats.total, bg: 'bg-cyan-300' },
          { label: 'Active Notices', value: stats.active, bg: 'bg-emerald-300' },
          { label: 'Updated Notices', value: stats.updated, bg: 'bg-yellow-300' },
          { label: 'Archived / Outdated', value: stats.archived, bg: 'bg-slate-200' },
        ].map((kpi) => (
          <div key={kpi.label} className={`neo-card rounded-3xl p-5 ${kpi.bg}`}>
            <div className="font-display text-4xl font-bold text-[#0F172A]">
              <AnimatedCounter value={kpi.value} />
            </div>
            <p className="text-xs font-extrabold text-[#0F172A] mt-1.5 uppercase tracking-wide">
              {kpi.label}
            </p>
          </div>
        ))}
      </section>

      {/* Yellow-Header Manage Notices Table */}
      <section className="neo-card rounded-3xl overflow-hidden bg-white">
        <div className="p-5 bg-yellow-300 border-b-2 border-[#0F172A] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            Manage All Notices ({filteredNotices.length})
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#0F172A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by title or ID..."
                className="pl-8 pr-3 py-1.5 text-xs font-semibold rounded-xl border-2 border-[#0F172A] bg-white focus:outline-none"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | NoticeStatus)}
              className="px-3 py-1.5 text-xs font-bold rounded-xl border-2 border-[#0F172A] bg-white"
            >
              <option value="All">All Statuses</option>
              <option value="Verified">Verified</option>
              <option value="Updated">Updated</option>
              <option value="Outdated">Outdated</option>
              <option value="Archived">Archived</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b-2 border-[#0F172A] text-[#0F172A] text-xs uppercase font-extrabold">
              <tr>
                <th className="px-5 py-3">Notice</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-slate-100">
              {filteredNotices.map((n) => (
                <tr key={n.id} className="hover:bg-yellow-50/60 transition-colors">
                  <td className="px-5 py-3.5 max-w-xs">
                    <Link
                      to={`/notices/${n.id}`}
                      className="font-extrabold text-[#0F172A] hover:text-[#2563EB] line-clamp-1"
                    >
                      {n.title}
                    </Link>
                    <div className="text-[11px] font-mono font-bold text-slate-500">
                      {n.id} • {n.issuedBy}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <CategoryBadge category={n.category} />
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <StatusBadge status={n.status} />
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap text-xs font-bold text-slate-600">
                    {formatShortDate(n.publicationDate)}
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        to={`/notices/${n.id}`}
                        className="p-1.5 rounded-lg bg-white border-2 border-[#0F172A] hover:-translate-y-0.5 transition-transform"
                        title="View Notice"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#0F172A]" />
                      </Link>
                      <button
                        onClick={() => {
                          setFormMode('edit');
                          setEditingNotice(n);
                          setFormOpen(true);
                        }}
                        className="p-1.5 rounded-lg bg-cyan-300 border-2 border-[#0F172A] hover:-translate-y-0.5 transition-transform"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5 text-[#0F172A]" />
                      </button>
                      {n.status !== 'Archived' && n.status !== 'Outdated' && (
                        <button
                          onClick={() => {
                            setFormMode('update');
                            setEditingNotice(n);
                            setFormOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-yellow-300 border-2 border-[#0F172A] hover:-translate-y-0.5 transition-transform"
                          title="Mark Updated"
                        >
                          <RefreshCw className="w-3.5 h-3.5 text-[#0F172A]" />
                        </button>
                      )}
                      {n.status === 'Archived' ? (
                        <button
                          onClick={() => restoreNotice(n.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-300 border-2 border-[#0F172A] text-[11px] font-extrabold"
                          title="Restore Notice"
                        >
                          <RotateCcw className="w-3 h-3" /> Restore
                        </button>
                      ) : (
                        <button
                          onClick={() => setArchiveTarget(n)}
                          className="p-1.5 rounded-lg bg-rose-400 text-white border-2 border-[#0F172A] hover:-translate-y-0.5 transition-transform"
                          title="Archive Notice"
                        >
                          <Archive className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <NoticeFormModal
        open={formOpen}
        mode={formMode}
        initialNotice={editingNotice}
        availableNotices={notices}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      <ConfirmDialog
        open={Boolean(archiveTarget)}
        title="Archive this notice?"
        description={`"${archiveTarget?.title ?? ''}" will be marked as Archived. It remains searchable in the Notice Archive.`}
        confirmLabel="Archive Notice"
        tone="warning"
        onCancel={() => setArchiveTarget(null)}
        onConfirm={() => {
          if (archiveTarget) archiveNotice(archiveTarget.id);
          setArchiveTarget(null);
        }}
      />
    </div>
  );
};
