import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, Archive, ArrowUpDown, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NoticeCategory, NoticePriority, NoticeStatus } from '../types';
import { NoticeCard } from '../components/NoticeCard';
import { getCategoryMeta } from '../components/Badges';

const CATEGORY_OPTIONS: Array<'All' | NoticeCategory> = [
  'All',
  'Examination',
  'Assignment',
  'Events',
  'Holidays',
  'Academic Updates',
];

const PRIORITY_OPTIONS: Array<'All' | NoticePriority> = ['All', 'High', 'Medium', 'Low'];
const STATUS_OPTIONS: Array<'All' | NoticeStatus> = [
  'All',
  'Verified',
  'Updated',
  'Outdated',
  'Archived',
];

export const NoticesArchivePage: React.FC = () => {
  const { notices } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState<'All' | NoticeCategory>(
    (searchParams.get('category') as NoticeCategory) || 'All'
  );
  const [priority, setPriority] = useState<'All' | NoticePriority>(
    (searchParams.get('priority') as NoticePriority) || 'All'
  );
  const [status, setStatus] = useState<'All' | NoticeStatus>(
    (searchParams.get('status') as NoticeStatus) || 'All'
  );
  const [dateFilter, setDateFilter] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>(
    searchParams.get('sort') === 'oldest' ? 'oldest' : 'newest'
  );

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) setQuery(qParam);
    const sParam = searchParams.get('status') as NoticeStatus | null;
    if (sParam && STATUS_OPTIONS.includes(sParam)) setStatus(sParam);
  }, [searchParams]);

  const filteredNotices = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return notices
      .filter((notice) => {
        if (category !== 'All' && notice.category !== category) return false;
        if (priority !== 'All' && notice.priority !== priority) return false;
        if (status !== 'All' && notice.status !== status) return false;
        if (dateFilter && notice.publicationDate !== dateFilter) return false;

        if (normalized) {
          const haystack = [
            notice.title,
            notice.description,
            notice.shortDescription,
            notice.issuedBy,
            notice.id,
            notice.category,
            ...(notice.tags ?? []),
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(normalized);
        }

        return true;
      })
      .sort((a, b) =>
        sortOrder === 'newest'
          ? b.publicationDate.localeCompare(a.publicationDate)
          : a.publicationDate.localeCompare(b.publicationDate)
      );
  }, [notices, query, category, priority, status, dateFilter, sortOrder]);

  const hasActiveFilters =
    query.trim() !== '' ||
    category !== 'All' ||
    priority !== 'All' ||
    status !== 'All' ||
    dateFilter !== '';

  const clearAllFilters = () => {
    setQuery('');
    setCategory('All');
    setPriority('All');
    setStatus('All');
    setDateFilter('');
    setSortOrder('newest');
    setSearchParams({});
  };

  const outdatedCount = notices.filter((n) => n.status === 'Outdated').length;
  const archivedCount = notices.filter((n) => n.status === 'Archived').length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
            Search & Notice Archive
          </h1>
          <p className="mt-1 text-sm font-semibold text-slate-600">
            Filter verified announcements, past circulars, and updated schedules.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {outdatedCount > 0 && (
            <button
              onClick={() => setStatus(status === 'Outdated' ? 'All' : 'Outdated')}
              className={`neo-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-extrabold ${
                status === 'Outdated' ? 'bg-amber-400 text-[#0F172A]' : 'bg-amber-100 text-[#0F172A]'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              {outdatedCount} Outdated
            </button>
          )}
          <button
            onClick={() => setStatus(status === 'Archived' ? 'All' : 'Archived')}
            className={`neo-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-extrabold ${
              status === 'Archived' ? 'bg-slate-300 text-[#0F172A]' : 'bg-white text-[#0F172A]'
            }`}
          >
            <Archive className="w-3.5 h-3.5" />
            {archivedCount} Archived
          </button>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="neo-card rounded-3xl p-5 space-y-4 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="relative md:col-span-5">
            <Search className="w-4 h-4 text-[#0F172A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search notices, examinations, assignments..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 border-2 border-[#0F172A] text-sm font-semibold focus:outline-none focus:bg-yellow-50"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0F172A]"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as 'All' | NoticePriority)}
            className="md:col-span-2 px-3 py-2.5 rounded-xl bg-white border-2 border-[#0F172A] text-sm font-bold text-[#0F172A]"
          >
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p === 'All' ? 'All Priorities' : p}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as 'All' | NoticeStatus)}
            className="md:col-span-2 px-3 py-2.5 rounded-xl bg-white border-2 border-[#0F172A] text-sm font-bold text-[#0F172A]"
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s === 'All' ? 'All Statuses' : s}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="md:col-span-3 px-3 py-2.5 rounded-xl bg-white border-2 border-[#0F172A] text-sm font-bold text-[#0F172A]"
          />
        </div>

        {/* Category Filter Pills + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_OPTIONS.map((opt) => {
              const active = category === opt;
              const meta = opt !== 'All' ? getCategoryMeta(opt) : null;
              return (
                <button
                  key={opt}
                  onClick={() => setCategory(opt)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#0F172A] transition-all ${
                    active
                      ? `${
                          meta ? `${meta.bg} ${meta.headerText}` : 'bg-[#0F172A] text-white'
                        } shadow-[2px_2px_0px_#0F172A]`
                      : 'bg-white text-[#0F172A] hover:bg-slate-100'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))}
              className="neo-btn px-3 py-1.5 rounded-xl bg-cyan-200 text-[#0F172A] text-xs font-extrabold inline-flex items-center gap-1.5"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              {sortOrder === 'newest' ? 'Newest' : 'Oldest'}
            </button>

            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="neo-btn px-3 py-1.5 rounded-xl bg-rose-500 text-white text-xs font-extrabold inline-flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" /> Clear Filters
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t-2 border-slate-100 text-xs font-bold text-slate-600">
          <span>
            Showing <strong className="text-[#0F172A]">{filteredNotices.length}</strong> of{' '}
            {notices.length} notices
          </span>
          <Link to="/notices/IC-2026-001" className="text-rose-600 font-extrabold hover:underline">
            Demo: Conflicting Exam Schedule →
          </Link>
        </div>
      </section>

      {/* Notice Results */}
      {filteredNotices.length === 0 ? (
        <section className="neo-card rounded-3xl p-12 text-center space-y-3 bg-white">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-yellow-300 border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] flex items-center justify-center">
            <Search className="w-8 h-8 text-[#0F172A]" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">No notices found.</h2>
          <p className="text-sm font-semibold text-slate-600">
            Try changing your search or filters.
          </p>
          <button
            onClick={clearAllFilters}
            className="neo-btn px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-extrabold"
          >
            Clear Search
          </button>
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNotices.map((notice) => (
            <NoticeCard key={notice.id} notice={notice} />
          ))}
        </section>
      )}
    </div>
  );
};
