import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  BellRing,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventCategory } from '../types';
import {
  formatDate,
  formatDaysRemainingLabel,
  formatShortDate,
  getDaysRemaining,
  isDateInRange,
  toIsoDate,
} from '../utils/dateUtils';
import { CategoryBadge, getCategoryMeta } from '../components/Badges';

const CATEGORY_FILTERS: Array<'All' | EventCategory> = [
  'All',
  'Examination',
  'Assignment',
  'Workshop',
  'Events',
  'Holidays',
  'Academic Updates',
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CalendarPage: React.FC = () => {
  const { events, savedEventIds, isEventSaved, toggleSaveEvent } = useApp();

  const todayIso = toIsoDate(new Date());
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11);
  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [categoryFilter, setCategoryFilter] = useState<'All' | EventCategory>('All');

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ dateIso: string | null; day: number | null }> = [];
    for (let i = 0; i < firstDay; i++) cells.push({ dateIso: null, day: null });
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, dateIso: toIsoDate(new Date(viewYear, viewMonth, d)) });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const filteredEvents = useMemo(
    () =>
      events
        .filter((e) => (categoryFilter === 'All' ? true : e.category === categoryFilter))
        .sort((a, b) => a.date.localeCompare(b.date)),
    [events, categoryFilter]
  );

  const selectedDayEvents = useMemo(
    () => filteredEvents.filter((ev) => isDateInRange(selectedDate, ev.date, ev.endDate)),
    [filteredEvents, selectedDate]
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
            Academic Calendar
          </h1>
          <p className="mt-1 text-sm font-semibold text-slate-600">
            Color-coded exams, assignments, workshops & campus holidays.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1.5 rounded-full bg-pink-200 border-2 border-[#0F172A] text-xs font-extrabold inline-flex items-center gap-1.5">
            <BellRing className="w-3.5 h-3.5" />
            {savedEventIds.length} Saved
          </span>
          <button
            onClick={() => {
              setViewYear(2026);
              setViewMonth(11);
              setSelectedDate(todayIso);
            }}
            className={`neo-btn px-4 py-2 rounded-xl text-xs font-extrabold ${
              viewMonth === 11 && viewYear === 2026
                ? 'bg-yellow-300 text-[#0F172A]'
                : 'bg-white text-[#0F172A]'
            }`}
          >
            Dec 2026
          </button>
          <button
            onClick={() => {
              setViewYear(2027);
              setViewMonth(0);
              setSelectedDate('2027-01-15');
            }}
            className={`neo-btn px-4 py-2 rounded-xl text-xs font-extrabold ${
              viewMonth === 0 && viewYear === 2027
                ? 'bg-cyan-300 text-[#0F172A]'
                : 'bg-white text-[#0F172A]'
            }`}
          >
            Jan 2027
          </button>
        </div>
      </section>

      {/* Filter Legend */}
      <section className="neo-card rounded-2xl p-3.5 bg-white flex flex-wrap gap-2">
        {CATEGORY_FILTERS.map((cat) => {
          const active = categoryFilter === cat;
          const meta = cat !== 'All' ? getCategoryMeta(cat) : null;
          return (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#0F172A] transition-all ${
                active
                  ? `${meta ? `${meta.bg} ${meta.headerText}` : 'bg-[#0F172A] text-white'} shadow-[2px_2px_0px_#0F172A]`
                  : 'bg-white text-[#0F172A] hover:bg-slate-100'
              }`}
            >
              {meta && (
                <span
                  className={`w-2.5 h-2.5 rounded-full border border-[#0F172A] ${
                    active ? 'bg-white' : meta.dot
                  }`}
                />
              )}
              {cat}
            </button>
          );
        })}
      </section>

      {/* Calendar + Selected Date Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 neo-card rounded-3xl p-4 sm:p-6 bg-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">{monthLabel}</h2>
            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrevMonth}
                className="neo-btn p-2 rounded-xl bg-white text-[#0F172A]"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextMonth}
                className="neo-btn p-2 rounded-xl bg-white text-[#0F172A]"
                aria-label="Next month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-extrabold text-[#0F172A] uppercase mb-2">
            {WEEKDAYS.map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {calendarCells.map((cell, idx) => {
              if (!cell.dateIso || cell.day === null) {
                return (
                  <div
                    key={`empty-${idx}`}
                    className="h-16 sm:h-20 rounded-xl bg-slate-50 border border-dashed border-slate-200"
                  />
                );
              }
              const dayEvents = filteredEvents.filter((ev) =>
                isDateInRange(cell.dateIso!, ev.date, ev.endDate)
              );
              const isToday = cell.dateIso === todayIso;
              const isSelected = cell.dateIso === selectedDate;

              return (
                <button
                  key={cell.dateIso}
                  onClick={() => setSelectedDate(cell.dateIso!)}
                  className={`h-16 sm:h-20 p-1.5 rounded-xl border-2 text-left flex flex-col justify-between transition-all ${
                    isSelected
                      ? 'border-[#0F172A] bg-yellow-300 shadow-[3px_3px_0px_#0F172A] -translate-y-0.5'
                      : isToday
                      ? 'border-[#0F172A] bg-cyan-200'
                      : 'border-slate-200 bg-white hover:border-[#0F172A]'
                  }`}
                >
                  <span className="text-xs font-extrabold text-[#0F172A]">
                    {cell.day}
                    {isToday && (
                      <span className="hidden md:inline text-[9px] font-black ml-1">(Today)</span>
                    )}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {dayEvents.map((ev) => (
                      <span
                        key={ev.id}
                        className={`w-2.5 h-2.5 rounded-full border border-[#0F172A] ${
                          getCategoryMeta(ev.category).dot
                        }`}
                        title={ev.title}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Selected Date Panel */}
        <aside className="neo-card rounded-3xl p-5 bg-white flex flex-col">
          <div className="pb-3 border-b-2 border-slate-100">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
              Selected Date
            </span>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              {formatDate(selectedDate)}
            </h2>
          </div>

          <div className="mt-4 space-y-3 flex-1">
            {selectedDayEvents.length === 0 ? (
              <div className="p-6 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 text-center">
                <p className="text-xs font-extrabold text-[#0F172A]">No events on this date.</p>
                <p className="text-[11px] font-semibold text-slate-500 mt-1">
                  Tap a dotted date or switch to Jan 2027.
                </p>
              </div>
            ) : (
              selectedDayEvents.map((ev) => {
                const reminderSaved = isEventSaved(ev.id);
                return (
                  <div
                    key={ev.id}
                    className="p-4 rounded-2xl bg-yellow-100 border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] space-y-2.5"
                  >
                    <CategoryBadge category={ev.category} />
                    <h3 className="font-display text-base font-bold text-[#0F172A]">{ev.title}</h3>
                    <p className="text-xs font-medium text-slate-700">{ev.description}</p>
                    <div className="space-y-1 text-[11px] font-bold text-[#0F172A]">
                      {ev.time && (
                        <p className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" /> {ev.time}
                        </p>
                      )}
                      {ev.location && (
                        <p className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" /> {ev.location}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        onClick={() => toggleSaveEvent(ev.id)}
                        className={`neo-btn px-3 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 ${
                          reminderSaved ? 'bg-emerald-300' : 'bg-white'
                        }`}
                      >
                        {reminderSaved ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Bell className="w-3.5 h-3.5" />
                        )}
                        {reminderSaved ? 'Saved!' : 'Save Reminder'}
                      </button>
                      {ev.linkedNoticeId && (
                        <Link
                          to={`/notices/${ev.linkedNoticeId}`}
                          className="text-xs font-extrabold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                        >
                          Notice <ExternalLink className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>
      </div>

      {/* Upcoming Events List */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#0F172A]">
          Upcoming Events & Reminders
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEvents.map((ev) => {
            const reminderSaved = isEventSaved(ev.id);
            const daysLeft = getDaysRemaining(ev.date);
            return (
              <div
                key={ev.id}
                className={`neo-card neo-card-hover rounded-3xl p-5 flex items-start justify-between gap-4 ${
                  isDateInRange(selectedDate, ev.date, ev.endDate) ? 'bg-yellow-100' : 'bg-white'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <CategoryBadge category={ev.category} />
                    <span
                      className={`px-2 py-0.5 rounded-md border-2 border-[#0F172A] text-[10px] font-extrabold ${
                        daysLeft >= 0 && daysLeft <= 7
                          ? 'bg-rose-400 text-white'
                          : 'bg-slate-100 text-[#0F172A]'
                      }`}
                    >
                      {formatDaysRemainingLabel(daysLeft)}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">{ev.title}</h3>
                  <p className="text-xs font-medium text-slate-600">{ev.description}</p>
                  <p className="text-xs font-extrabold text-[#0F172A] pt-1">
                    {formatShortDate(ev.date)}
                    {ev.endDate ? ` – ${formatShortDate(ev.endDate)}` : ''}
                  </p>
                </div>
                <button
                  onClick={() => toggleSaveEvent(ev.id)}
                  className={`neo-btn shrink-0 px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 ${
                    reminderSaved ? 'bg-emerald-300 text-[#0F172A]' : 'bg-white text-[#0F172A]'
                  }`}
                >
                  {reminderSaved ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Bell className="w-3.5 h-3.5" />
                  )}
                  {reminderSaved ? 'Saved!' : 'Save'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
