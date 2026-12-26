import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CalendarEvent, Notice, ToastMessage, UserRole } from '../types';
import { SEED_EVENTS, SEED_NOTICES } from '../data/seedData';
import { toIsoDate } from '../utils/dateUtils';

const STORAGE_KEYS = {
  role: 'infoclick_role_v1',
  notices: 'infoclick_notices_v1',
  savedNotices: 'infoclick_saved_notices_v1',
  savedEvents: 'infoclick_saved_events_v1',
};

export interface NoticeInput {
  title: string;
  description: string;
  category: Notice['category'];
  priority: Notice['priority'];
  issuedBy: string;
  publisherName?: string;
  publicationDate: string;
  validUntil: string;
  status: Notice['status'];
  source?: string;
  supersedesId?: string;
  actionNote?: string;
}

interface AppContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  notices: Notice[];
  events: CalendarEvent[];
  savedNoticeIds: string[];
  savedEventIds: string[];
  toasts: ToastMessage[];
  confettiActive: boolean;
  triggerCelebration: () => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  toggleSaveNotice: (noticeId: string) => void;
  isNoticeSaved: (noticeId: string) => boolean;
  toggleSaveEvent: (eventId: string) => void;
  isEventSaved: (eventId: string) => boolean;
  publishNotice: (input: NoticeInput) => Notice;
  updateNotice: (id: string, input: Partial<NoticeInput>, markAsUpdated?: boolean) => void;
  archiveNotice: (id: string) => void;
  restoreNotice: (id: string) => void;
  getNoticeById: (id: string) => Notice | undefined;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>(() =>
    readStorage<UserRole>(STORAGE_KEYS.role, 'student')
  );
  const [notices, setNotices] = useState<Notice[]>(() =>
    readStorage<Notice[]>(STORAGE_KEYS.notices, SEED_NOTICES)
  );
  const [events] = useState<CalendarEvent[]>(SEED_EVENTS);
  const [savedNoticeIds, setSavedNoticeIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.savedNotices, ['IC-2026-010', 'IC-2026-003'])
  );
  const [savedEventIds, setSavedEventIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.savedEvents, ['EV-2027-07'])
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [confettiActive, setConfettiActive] = useState(false);

  const triggerCelebration = useCallback(() => {
    setConfettiActive(true);
    window.setTimeout(() => setConfettiActive(false), 700);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.role, JSON.stringify(role));
    } catch {
      // ignore storage quota errors
    }
  }, [role]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notices, JSON.stringify(notices));
    } catch {
      // ignore storage quota errors
    }
  }, [notices]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.savedNotices, JSON.stringify(savedNoticeIds));
    } catch {
      // ignore storage quota errors
    }
  }, [savedNoticeIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.savedEvents, JSON.stringify(savedEventIds));
    } catch {
      // ignore storage quota errors
    }
  }, [savedEventIds]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3800);
    },
    [dismissToast]
  );

  const setRole = useCallback(
    (nextRole: UserRole) => {
      setRoleState(nextRole);
      addToast({
        type: 'info',
        title: nextRole === 'admin' ? 'Switched to Admin / Faculty Mode' : 'Switched to Student Mode',
        message:
          nextRole === 'admin'
            ? 'You can now publish, edit, update, and archive official notices.'
            : 'Viewing the centralized student academic portal.',
      });
    },
    [addToast]
  );

  const toggleSaveNotice = useCallback(
    (noticeId: string) => {
      setSavedNoticeIds((prev) => {
        const exists = prev.includes(noticeId);
        const target = notices.find((n) => n.id === noticeId);
        if (exists) {
          addToast({
            type: 'info',
            title: 'Removed from Saved Notices',
            message: target?.title,
          });
          return prev.filter((id) => id !== noticeId);
        } else {
          triggerCelebration();
          addToast({
            type: 'success',
            title: 'Bookmarked to Saved Notices!',
            message: target ? `"${target.title}" is saved for quick access.` : undefined,
          });
          return [noticeId, ...prev];
        }
      });
    },
    [addToast, notices, triggerCelebration]
  );

  const isNoticeSaved = useCallback(
    (noticeId: string) => savedNoticeIds.includes(noticeId),
    [savedNoticeIds]
  );

  const toggleSaveEvent = useCallback(
    (eventId: string) => {
      setSavedEventIds((prev) => {
        const exists = prev.includes(eventId);
        const target = events.find((e) => e.id === eventId);
        if (exists) {
          addToast({
            type: 'info',
            title: 'Reminder Removed',
            message: target?.title,
          });
          return prev.filter((id) => id !== eventId);
        } else {
          triggerCelebration();
          addToast({
            type: 'success',
            title: 'Reminder Saved! You’re all set!',
            message: target ? `"${target.title}" is pinned to your dashboard reminders.` : undefined,
          });
          return [eventId, ...prev];
        }
      });
    },
    [addToast, events, triggerCelebration]
  );

  const isEventSaved = useCallback(
    (eventId: string) => savedEventIds.includes(eventId),
    [savedEventIds]
  );

  const makeShortDescription = (text: string) => {
    const clean = text.replace(/\s+/g, ' ').trim();
    return clean.length > 145 ? `${clean.slice(0, 142).trim()}...` : clean;
  };

  const publishNotice = useCallback(
    (input: NoticeInput): Notice => {
      const nextNum = notices.reduce((max, n) => {
        const parts = n.id.split('-');
        const num = Number(parts[parts.length - 1]);
        return Number.isFinite(num) && num > max ? num : max;
      }, 13);
      const id = `IC-2026-${String(nextNum + 1).padStart(3, '0')}`;
      const todayIso = toIsoDate(new Date());

      const newNotice: Notice = {
        id,
        title: input.title.trim(),
        shortDescription: makeShortDescription(input.description),
        description: input.description.trim(),
        category: input.category,
        priority: input.priority,
        status: input.supersedesId ? 'Updated' : input.status,
        issuedBy: input.issuedBy.trim(),
        publisherName: input.publisherName?.trim() || 'Authorized Faculty Publisher',
        publicationDate: input.publicationDate,
        lastUpdatedDate: todayIso,
        validUntil: input.validUntil,
        source: input.source?.trim() || `InfoClick Official Portal #${id}`,
        supersedesId: input.supersedesId || undefined,
        actionNote: input.actionNote?.trim() || undefined,
        tags: [input.category, input.priority === 'High' ? 'Important' : 'Official'],
      };

      setNotices((prev) => {
        const updatedPrev = input.supersedesId
          ? prev.map((item) =>
              item.id === input.supersedesId
                ? {
                    ...item,
                    status: 'Outdated' as const,
                    supersededById: id,
                    lastUpdatedDate: todayIso,
                  }
                : item
            )
          : prev;
        return [newNotice, ...updatedPrev];
      });

      triggerCelebration();
      addToast({
        type: 'success',
        title: 'BOOM! Notice Published Live!',
        message: `"${newNotice.title}" is now live in the Student Dashboard & Archive.`,
      });

      return newNotice;
    },
    [addToast, notices, triggerCelebration]
  );

  const updateNotice = useCallback(
    (id: string, input: Partial<NoticeInput>, markAsUpdated = false) => {
      const todayIso = toIsoDate(new Date());
      setNotices((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;
          const nextDescription =
            input.description !== undefined ? input.description.trim() : item.description;
          return {
            ...item,
            title: input.title !== undefined ? input.title.trim() : item.title,
            description: nextDescription,
            shortDescription: makeShortDescription(nextDescription),
            category: input.category ?? item.category,
            priority: input.priority ?? item.priority,
            issuedBy: input.issuedBy !== undefined ? input.issuedBy.trim() : item.issuedBy,
            publisherName:
              input.publisherName !== undefined && input.publisherName.trim()
                ? input.publisherName.trim()
                : item.publisherName,
            publicationDate: input.publicationDate ?? item.publicationDate,
            validUntil: input.validUntil ?? item.validUntil,
            status: markAsUpdated ? 'Updated' : input.status ?? item.status,
            source:
              input.source !== undefined && input.source.trim()
                ? input.source.trim()
                : item.source,
            actionNote:
              input.actionNote !== undefined ? input.actionNote.trim() || undefined : item.actionNote,
            lastUpdatedDate: todayIso,
          };
        })
      );
      if (markAsUpdated) triggerCelebration();
      addToast({
        type: 'success',
        title: markAsUpdated ? 'Notice Marked as Updated!' : 'Notice Updated!',
        message: 'Changes are immediately reflected across the student portal.',
      });
    },
    [addToast, triggerCelebration]
  );

  const archiveNotice = useCallback(
    (id: string) => {
      const todayIso = toIsoDate(new Date());
      const target = notices.find((n) => n.id === id);
      setNotices((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: 'Archived', lastUpdatedDate: todayIso } : item
        )
      );
      addToast({
        type: 'warning',
        title: 'Notice Archived',
        message: target
          ? `"${target.title}" moved to archive and remains searchable.`
          : 'Notice moved to archive.',
      });
    },
    [addToast, notices]
  );

  const restoreNotice = useCallback(
    (id: string) => {
      const todayIso = toIsoDate(new Date());
      const target = notices.find((n) => n.id === id);
      setNotices((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: 'Verified', lastUpdatedDate: todayIso } : item
        )
      );
      addToast({
        type: 'success',
        title: 'Notice Restored',
        message: target ? `"${target.title}" is active and verified again.` : 'Notice restored.',
      });
    },
    [addToast, notices]
  );

  const getNoticeById = useCallback(
    (id: string) => notices.find((n) => n.id === id),
    [notices]
  );

  const resetDemoData = useCallback(() => {
    setNotices(SEED_NOTICES);
    setSavedNoticeIds(['IC-2026-010', 'IC-2026-003']);
    setSavedEventIds(['EV-2027-07']);
    setRoleState('student');
    addToast({
      type: 'info',
      title: 'Demo Data Reset',
      message: 'All sample notices, saved items, and reminders have been restored.',
    });
  }, [addToast]);

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        notices,
        events,
        savedNoticeIds,
        savedEventIds,
        toasts,
        confettiActive,
        triggerCelebration,
        addToast,
        dismissToast,
        toggleSaveNotice,
        isNoticeSaved,
        toggleSaveEvent,
        isEventSaved,
        publishNotice,
        updateNotice,
        archiveNotice,
        restoreNotice,
        getNoticeById,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
