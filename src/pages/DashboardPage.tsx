import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  Bookmark,
  Calendar,
  CalendarDays,
  Clock,
  FileText,
  Layers,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuthInfo } from '../context/AuthContext';
import {
  formatDaysRemainingLabel,
  formatShortDate,
  formatTodayBanner,
  getDaysRemaining,
  isRecentNotice,
} from '../utils/dateUtils';
import { NoticeCard } from '../components/NoticeCard';
import { getCategoryMeta } from '../components/Badges';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { NoticeCategory } from '../types';

const DASHBOARD_CATEGORIES: Array<'All' | NoticeCategory> = [
  'All',
  'Examination',
  'Assignment',
  'Events',
  'Holidays',
  'Academic Updates',
];

export const DashboardPage: React.FC = () => {
  const { notices, events, savedNoticeIds, savedEventIds } = useApp();
  const { user } = useAuthInfo();
  const [selectedCategory, setSelectedCategory] = useState<'All' | NoticeCategory>('All');

  const stats = useMemo(() => {
    const activeNotices = notices.filter((n) => n.status !== 'Archived');
    const newUpdates = notices.filter(
      (n) =>
        n.status !== 'Archived' &&
        (n.status === 'Updated' || isRecentNotice(n.publicationDate, 10))
    );
    const upcomingDeadlines = events.filter((e) => getDaysRemaining(e.date) >= 0);

    return {
      totalNotices: activeNotices.length,
      newUpdates: newUpdates.length,
      upcomingDeadlines: upcomingDeadlines.length,
      savedNotices: savedNoticeIds.length,
    };
  }, [notices, events, savedNoticeIds]);

  const importantAnnouncements = useMemo(() => {
    return notices
      .filter((n) => n.status !== 'Archived' && n.status !== 'Outdated')
      .filter((n) => (selectedCategory === 'All' ? true : n.category === selectedCategory))
      .sort((a, b) => {
        const dateDiff = b.lastUpdatedDate.localeCompare(a.lastUpdatedDate);
        if (dateDiff !== 0) return dateDiff;
        const pubDiff = b.publicationDate.localeCompare(a.publicationDate);
        if (pubDiff !== 0) return pubDiff;
        if (a.status === 'Updated' && b.status !== 'Updated') return -1;
        if (b.status === 'Updated' && a.status !== 'Updated') return 1;
        return b.id.localeCompare(a.id);
      })
      .slice(0, 6);
  }, [notices, selectedCategory]);

  const upcomingEvents = useMemo(() => {
    return events
      .filter((e) => getDaysRemaining(e.date) >= 0)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 5);
  }, [events]);

  const savedReminders = useMemo(() => {
    return events
      .filter((e) => savedEventIds.includes(e.id) && getDaysRemaining(e.date) >= 0)
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [events, savedEventIds]);

  const outdatedConflictNotice = useMemo(
    () => notices.find((n) => n.status === 'Outdated' && n.supersededById),
    [notices]
  );

  const latestRevisedNotice = useMemo(() => {
    if (!outdatedConflictNotice?.supersededById) return undefined;
    return notices.find((n) => n.id === outdatedConflictNotice.supersededById);
  }, [notices, outdatedConflictNotice]);

  const firstName = user?.firstName || 'Student';

  return (
    <div className="space-y-7 animate-fade-in">
      {/* BOLD VIBRANT HERO BANNER */}
      <section className="neo-card rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[#2563EB] via-[#8B5CF6] to-[#EC4899] text-white relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-52 h-52 rounded-full bg-yellow-300/40 border-2 border-[#0F172A] animate-float hidden sm:block" />
        <div className="absolute right-24 -bottom-12 w-36 h-36 rounded-2xl rotate-12 bg-cyan-300/40 border-2 border-[#0F172A] hidden sm:block" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-yellow-300 text-[#0F172A] border-2 border-[#0F172A] text-xs font-extrabold shadow-[2px_2px_0px_#0F172A] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse-soft" />
                LIVE • Odd Semester 2026–27
              </span>
              <span className="px-3 py-1 rounded-full bg-white text-[#0F172A] border-2 border-[#0F172A] text-xs font-extrabold inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {formatTodayBanner()}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight drop-shadow-[2px_2px_0px_rgba(15,23,42,0.5)]">
              Good Morning, {firstName}!
            </h1>
            <p className="text-white/95 font-semibold text-sm sm:text-base">
              Zero WhatsApp chaos. All verified notices, exam schedules, assignments & events in
              one bold, energetic hub.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/notices"
              className="neo-btn px-5 py-3 rounded-2xl bg-yellow-300 text-[#0F172A] font-extrabold text-sm flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              Explore Notices
            </Link>
            <Link
              to="/calendar"
              className="neo-btn px-5 py-3 rounded-2xl bg-white text-[#0F172A] font-extrabold text-sm flex items-center gap-2"
            >
              <CalendarDays className="w-4 h-4" />
              Calendar
            </Link>
          </div>
        </div>
      </section>

      {/* EYE-CATCHING STRIPED CONFLICT ALERT BANNER */}
      {outdatedConflictNotice && latestRevisedNotice && (
        <section className="neo-card neo-card-coral bg-stripes-alert rounded-3xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 animate-fade-up">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500 text-white border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-white border-2 border-[#0F172A] text-[10px] font-extrabold uppercase tracking-wider animate-pulse-soft">
                  Conflict Alert
                </span>
                <span className="text-xs font-extrabold text-[#0F172A]">
                  Outdated WhatsApp Notice vs Verified Schedule
                </span>
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F172A]">
                Revised Internal Assessment Exam Schedule Available!
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-700">
                An old schedule ({formatShortDate(outdatedConflictNotice.publicationDate)}) is still
                circulating. Switch to the verified revised timetable (
                {formatShortDate(latestRevisedNotice.publicationDate)}) so you never miss the right
                dates.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to={`/notices/${latestRevisedNotice.id}`}
              className="neo-btn px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5"
            >
              View Latest Notice
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={`/notices/${outdatedConflictNotice.id}`}
              className="neo-btn px-4 py-2.5 rounded-xl bg-white text-[#0F172A] text-xs sm:text-sm font-extrabold"
            >
              Inspect Outdated
            </Link>
          </div>
        </section>
      )}

      {/* 4 VIVID BENTO KPI STAT CARDS */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            to: '/notices',
            label: 'Total Notices',
            value: stats.totalNotices,
            icon: Layers,
            bg: 'bg-cyan-300',
            badge: 'All',
          },
          {
            to: '/notices?sort=newest',
            label: 'Verified Updates',
            value: stats.newUpdates,
            icon: ShieldCheck,
            bg: 'bg-emerald-300',
            badge: 'Live',
          },
          {
            to: '/calendar',
            label: 'Upcoming Deadlines',
            value: stats.upcomingDeadlines,
            icon: Clock,
            bg: 'bg-yellow-300',
            badge: 'Track',
          },
          {
            to: '/saved',
            label: 'Saved Notices',
            value: stats.savedNotices,
            icon: Bookmark,
            bg: 'bg-pink-300',
            badge: 'Yours',
          },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              to={stat.to}
              className={`neo-card neo-card-hover rounded-3xl p-5 ${stat.bg} animate-fade-up stagger-${idx + 1}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-11 h-11 rounded-2xl bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_#0F172A] flex items-center justify-center text-[#0F172A]">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#0F172A] text-white text-[10px] font-extrabold uppercase tracking-wider">
                  {stat.badge}
                </span>
              </div>
              <div className="font-display text-4xl font-bold text-[#0F172A] leading-none">
                <AnimatedCounter value={stat.value} />
              </div>
              <p className="text-xs sm:text-sm font-extrabold text-[#0F172A]/85 mt-1.5">
                {stat.label}
              </p>
            </Link>
          );
        })}
      </section>

      {/* MAIN GRID: Important Announcements + Deadlines Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-2xl font-bold text-[#0F172A] flex items-center gap-2">
              Important Announcements
              <span className="px-2.5 py-0.5 rounded-full bg-yellow-300 border-2 border-[#0F172A] text-[10px] font-extrabold">
                HOT
              </span>
            </h2>
            <Link
              to="/notices"
              className="neo-btn px-3.5 py-1.5 rounded-xl bg-white text-[#0F172A] text-xs font-extrabold flex items-center gap-1"
            >
              See All
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Multi-color Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {DASHBOARD_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const meta = cat !== 'All' ? getCategoryMeta(cat) : null;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#0F172A] transition-all ${
                    active
                      ? `${
                          meta ? `${meta.bg} ${meta.headerText}` : 'bg-[#0F172A] text-white'
                        } shadow-[2px_2px_0px_#0F172A]`
                      : 'bg-white text-[#0F172A] hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {importantAnnouncements.length === 0 ? (
            <div className="neo-card rounded-3xl p-10 text-center bg-white">
              <p className="font-display text-lg font-bold text-[#0F172A]">
                No active notices in {selectedCategory}.
              </p>
              <button
                onClick={() => setSelectedCategory('All')}
                className="mt-3 neo-btn px-4 py-2 rounded-xl bg-yellow-300 text-xs font-extrabold text-[#0F172A]"
              >
                Show All Announcements
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {importantAnnouncements.map((notice) => (
                <NoticeCard key={notice.id} notice={notice} compact />
              ))}
            </div>
          )}
        </section>

        {/* Right Sidebar */}
        <aside className="space-y-5">
          {/* Upcoming Deadlines */}
          <section className="neo-card rounded-3xl p-5 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-bold text-[#0F172A]">Upcoming Deadlines</h2>
              <div className="w-9 h-9 rounded-xl bg-amber-300 border-2 border-[#0F172A] flex items-center justify-center">
                <Clock className="w-4 h-4 text-[#0F172A]" />
              </div>
            </div>

            <div className="space-y-3">
              {upcomingEvents.map((event) => {
                const meta = getCategoryMeta(event.category);
                const daysLeft = getDaysRemaining(event.date);
                return (
                  <Link
                    key={event.id}
                    to="/calendar"
                    className="p-3 rounded-2xl bg-slate-50 border-2 border-[#0F172A] shadow-[2px_2px_0px_#0F172A] hover:-translate-y-0.5 transition-transform flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-3 h-3 rounded-full border border-[#0F172A] shrink-0 ${meta.dot}`}
                      />
                      <div className="truncate">
                        <h4 className="text-xs sm:text-sm font-extrabold text-[#0F172A] truncate">
                          {event.title}
                        </h4>
                        <p className="text-[11px] font-semibold text-slate-500">
                          {formatShortDate(event.date)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 px-2 py-1 rounded-lg border-2 border-[#0F172A] text-[10px] font-extrabold ${
                        daysLeft <= 7 ? 'bg-rose-400 text-white' : 'bg-yellow-300 text-[#0F172A]'
                      }`}
                    >
                      {formatDaysRemainingLabel(daysLeft)}
                    </span>
                  </Link>
                );
              })}
            </div>

            <Link
              to="/calendar"
              className="mt-4 w-full neo-btn py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
            >
              Open Full Calendar
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </section>

          {/* Pinned Reminders */}
          <section className="neo-card rounded-3xl p-5 bg-white">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-base font-bold text-[#0F172A] flex items-center gap-2">
                <BellRing className="w-4 h-4 text-[#2563EB]" />
                Your Reminders
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-cyan-200 border border-[#0F172A] text-[10px] font-extrabold text-[#0F172A]">
                {savedReminders.length} active
              </span>
            </div>

            {savedReminders.length === 0 ? (
              <div className="p-4 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 text-center">
                <p className="text-xs font-semibold text-slate-600">No reminders pinned yet.</p>
                <Link
                  to="/calendar"
                  className="mt-1 inline-block text-xs font-extrabold text-[#2563EB] hover:underline"
                >
                  Open Calendar →
                </Link>
              </div>
            ) : (
              <ul className="space-y-2">
                {savedReminders.slice(0, 3).map((rem) => (
                  <li
                    key={rem.id}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-emerald-100 border-2 border-[#0F172A]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-[#0F172A] truncate">{rem.title}</p>
                      <p className="text-[11px] font-semibold text-slate-600">
                        {formatShortDate(rem.date)}
                      </p>
                    </div>
                    <span className="text-[10px] font-extrabold text-[#0F172A] bg-white border border-[#0F172A] px-2 py-0.5 rounded-md whitespace-nowrap">
                      {formatDaysRemainingLabel(getDaysRemaining(rem.date))}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Quick Shortcuts Bento */}
          <section className="neo-card rounded-3xl p-5 bg-white">
            <h2 className="font-display text-sm font-bold text-[#0F172A] uppercase tracking-wider mb-3">
              Quick Shortcuts
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'All Notices', icon: FileText, to: '/notices', bg: 'bg-cyan-300' },
                { label: 'Saved Items', icon: Bookmark, to: '/saved', bg: 'bg-pink-300' },
                { label: 'Calendar', icon: CalendarDays, to: '/calendar', bg: 'bg-emerald-300' },
                {
                  label: 'Conflict Demo',
                  icon: AlertTriangle,
                  to: '/notices/IC-2026-001',
                  bg: 'bg-amber-300',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={`neo-btn p-3.5 rounded-2xl ${item.bg} text-[#0F172A] flex flex-col items-center justify-center gap-1.5 text-xs font-extrabold`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
