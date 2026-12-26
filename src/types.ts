export type UserRole = 'student' | 'admin';

export type NoticeCategory =
  | 'Examination'
  | 'Assignment'
  | 'Events'
  | 'Holidays'
  | 'Academic Updates';

export type EventCategory =
  | 'Examination'
  | 'Assignment'
  | 'Workshop'
  | 'Events'
  | 'Holidays'
  | 'Academic Updates';

export type NoticePriority = 'High' | 'Medium' | 'Low';

export type NoticeStatus = 'Verified' | 'Updated' | 'Outdated' | 'Archived';

export interface ScheduleRow {
  subject: string;
  code: string;
  date: string;
  time: string;
  venue: string;
  changed?: boolean;
}

export interface ChangeSummaryItem {
  field: string;
  previous: string;
  revised: string;
}

export interface Notice {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  category: NoticeCategory;
  priority: NoticePriority;
  status: NoticeStatus;
  issuedBy: string;
  publisherName: string;
  publicationDate: string; // YYYY-MM-DD
  lastUpdatedDate: string; // YYYY-MM-DD
  validUntil: string; // YYYY-MM-DD
  source: string;
  tags?: string[];
  supersededById?: string;
  supersedesId?: string;
  conflictContext?: string;
  scheduleRows?: ScheduleRow[];
  changeSummary?: ChangeSummaryItem[];
  attachments?: { name: string; size: string; type: string }[];
  actionNote?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  time?: string;
  location?: string;
  description: string;
  priority: NoticePriority;
  linkedNoticeId?: string;
}

export interface DepartmentInfo {
  name: string;
  head: string;
  email: string;
  phone: string;
  office: string;
  hours: string;
  portalId: string;
  description: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
}
