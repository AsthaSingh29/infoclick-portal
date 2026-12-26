import React from 'react';
import { Link } from 'react-router-dom';
import { BellRing, Bookmark, CalendarDays, Search, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NoticeCard } from '../components/NoticeCard';
import { CategoryBadge } from '../components/Badges';
import { formatDaysRemainingLabel, formatShortDate, getDaysRemaining } from '../utils/dateUtils';

export const SavedNoticesPage: React.FC = () => {
  const { notices, events, savedNoticeIds, savedEventIds, toggleSaveEvent } = useApp();

  const savedNotices = notices.filter((n) => savedNoticeIds.includes(n.id));
  const savedReminders = events
    .filter((e) => savedEventIds.includes(e.id))
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="space-y-8 animate-fade-in">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
            Saved Notices & Reminders
          </h1>
          <p className="mt-1 text-sm font-semibold text-slate-600">
            Your bookmarked updates and pinned deadlines, ready for one-click access.
          </p>
        </div>

        <Link
          to="/notices"
          className="neo-btn inline-flex items-center gap-2 px-4 py-2 text-sm font-extrabold bg-yellow-300 text-[#0F172A] rounded-xl"
        >
          <Search className="w-4 h-4" />
          Browse More Notices
        </Link>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-pink-300 border-2 border-[#0F172A] flex items-center justify-center">
            <Bookmark className="w-4 h-4 text-[#0F172A]" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Bookmarked Notices ({savedNotices.length})
          </h2>
        </div>

        {savedNotices.length === 0 ? (
          <div className="neo-card rounded-3xl p-12 text-center bg-white">
            <h3 className="font-display text-xl font-bold text-[#0F172A]">No saved notices yet!</h3>
            <p className="mt-1 text-sm font-semibold text-slate-600">
              Tap the bookmark icon on any notice card to pin it here.
            </p>
            <Link
              to="/notices"
              className="mt-5 inline-flex neo-btn px-5 py-2.5 text-sm font-extrabold bg-[#2563EB] text-white rounded-xl"
            >
              Explore Notices
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedNotices.map((notice) => (
              <NoticeCard key={notice.id} notice={notice} />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-emerald-300 border-2 border-[#0F172A] flex items-center justify-center">
            <BellRing className="w-4 h-4 text-[#0F172A]" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Saved Calendar Reminders ({savedReminders.length})
          </h2>
        </div>

        {savedReminders.length === 0 ? (
          <div className="neo-card rounded-3xl p-10 text-center bg-white">
            <p className="font-display text-lg font-bold text-[#0F172A]">No event reminders saved.</p>
            <Link
              to="/calendar"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2563EB] hover:underline"
            >
              <CalendarDays className="w-4 h-4" /> Open Academic Calendar →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedReminders.map((ev) => (
              <div
                key={ev.id}
                className="neo-card rounded-3xl p-5 bg-white flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <CategoryBadge category={ev.category} />
                    <span className="px-2 py-0.5 rounded-md bg-yellow-300 border border-[#0F172A] text-[10px] font-extrabold">
                      {formatDaysRemainingLabel(getDaysRemaining(ev.date))}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-[#0F172A]">
                    {ev.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    {formatShortDate(ev.date)}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t-2 border-slate-100">
                  {ev.linkedNoticeId ? (
                    <Link
                      to={`/notices/${ev.linkedNoticeId}`}
                      className="text-xs font-extrabold text-[#2563EB] hover:underline"
                    >
                      View Notice →
                    </Link>
                  ) : (
                    <span />
                  )}
                  <button
                    onClick={() => toggleSaveEvent(ev.id)}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-rose-600 hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
