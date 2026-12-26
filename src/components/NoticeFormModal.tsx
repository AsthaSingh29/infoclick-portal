import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, RefreshCw, X } from 'lucide-react';
import { Notice, NoticeCategory, NoticePriority, NoticeStatus } from '../types';
import { DEPARTMENT_NAMES } from '../data/seedData';
import { NoticeInput } from '../context/AppContext';
import { toIsoDate } from '../utils/dateUtils';

interface NoticeFormModalProps {
  open: boolean;
  mode: 'create' | 'edit' | 'update';
  initialNotice?: Notice | null;
  availableNotices: Notice[];
  onClose: () => void;
  onSubmit: (data: NoticeInput, existingId?: string, markAsUpdated?: boolean) => void;
}

const CATEGORIES: NoticeCategory[] = [
  'Examination',
  'Assignment',
  'Events',
  'Holidays',
  'Academic Updates',
];

const PRIORITIES: NoticePriority[] = ['High', 'Medium', 'Low'];
const STATUSES: NoticeStatus[] = ['Verified', 'Updated', 'Outdated', 'Archived'];

export const NoticeFormModal: React.FC<NoticeFormModalProps> = ({
  open,
  mode,
  initialNotice,
  availableNotices,
  onClose,
  onSubmit,
}) => {
  const today = toIsoDate(new Date());

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<NoticeCategory>('Academic Updates');
  const [priority, setPriority] = useState<NoticePriority>('Medium');
  const [issuedBy, setIssuedBy] = useState(DEPARTMENT_NAMES[0]);
  const [publisherName, setPublisherName] = useState('');
  const [publicationDate, setPublicationDate] = useState(today);
  const [validUntil, setValidUntil] = useState('2027-01-31');
  const [status, setStatus] = useState<NoticeStatus>('Verified');
  const [source, setSource] = useState('');
  const [supersedesId, setSupersedesId] = useState('');
  const [actionNote, setActionNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setErrors({});
    if (initialNotice && (mode === 'edit' || mode === 'update')) {
      setTitle(initialNotice.title);
      setDescription(initialNotice.description);
      setCategory(initialNotice.category);
      setPriority(initialNotice.priority);
      setIssuedBy(initialNotice.issuedBy);
      setPublisherName(initialNotice.publisherName);
      setPublicationDate(initialNotice.publicationDate);
      setValidUntil(initialNotice.validUntil);
      setStatus(mode === 'update' ? 'Updated' : initialNotice.status);
      setSource(initialNotice.source);
      setSupersedesId(initialNotice.supersedesId ?? '');
      setActionNote(initialNotice.actionNote ?? '');
    } else {
      setTitle('');
      setDescription('');
      setCategory('Academic Updates');
      setPriority('Medium');
      setIssuedBy(DEPARTMENT_NAMES[0]);
      setPublisherName('Dr. Meera Kulkarni (HOD)');
      setPublicationDate(today);
      setValidUntil('2027-01-31');
      setStatus('Verified');
      setSource('');
      setSupersedesId('');
      setActionNote('');
    }
  }, [open, initialNotice, mode, today]);

  if (!open) return null;

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!title.trim() || title.trim().length < 5) {
      nextErrors.title = 'Please enter a descriptive notice title (at least 5 characters).';
    }
    if (!description.trim() || description.trim().length < 20) {
      nextErrors.description = 'Please enter the full notice description (at least 20 characters).';
    }
    if (!issuedBy.trim()) {
      nextErrors.issuedBy = 'Please select the issuing department.';
    }
    if (!publicationDate) {
      nextErrors.publicationDate = 'Publication date is required.';
    }
    if (!validUntil) {
      nextErrors.validUntil = 'Validity date is required.';
    } else if (publicationDate && validUntil < publicationDate) {
      nextErrors.validUntil = 'Validity date must be on or after the publication date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(
      {
        title,
        description,
        category,
        priority,
        issuedBy,
        publisherName,
        publicationDate,
        validUntil,
        status: mode === 'update' ? 'Updated' : status,
        source,
        supersedesId: mode === 'create' ? supersedesId || undefined : undefined,
        actionNote,
      },
      initialNotice?.id,
      mode === 'update'
    );
    onClose();
  };

  const heading =
    mode === 'create'
      ? 'Publish New Notice'
      : mode === 'update'
      ? 'Mark Notice as Updated'
      : 'Edit Existing Notice';

  const submitLabel =
    mode === 'create'
      ? 'Publish Notice Live'
      : mode === 'update'
      ? 'Save & Mark Updated'
      : 'Save Changes';

  const activeSupersedeOptions = availableNotices.filter(
    (n) => n.status !== 'Archived' && n.id !== initialNotice?.id && !n.supersededById
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="neo-card rounded-3xl w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white">
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-violet-300 border-b-2 border-[#0F172A]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white border-2 border-[#0F172A] shadow-[2px_2px_0px_#0F172A] text-[#0F172A] flex items-center justify-center">
              {mode === 'update' ? (
                <RefreshCw className="w-4 h-4" />
              ) : (
                <CheckCircle2 className="w-4 h-4" />
              )}
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">{heading}</h3>
              <p className="text-xs font-extrabold text-[#0F172A]/75">
                {mode === 'create'
                  ? 'Changes go live immediately across the student portal.'
                  : `Editing notice ID: ${initialNotice?.id}`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl border-2 border-[#0F172A] bg-white hover:bg-slate-100 transition-colors"
            aria-label="Close form"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
          {mode === 'update' && (
            <div className="p-3.5 rounded-2xl bg-cyan-100 border-2 border-[#0F172A] text-xs font-bold text-[#0F172A]">
              Updating this notice switches its status badge to <strong>Updated</strong> and
              refreshes its timestamp everywhere.
            </div>
          )}

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
              Notice Title <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Semester VI Project Viva Schedule"
              className={`w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border-2 bg-slate-50 focus:bg-yellow-50 focus:outline-none ${
                errors.title ? 'border-rose-500' : 'border-[#0F172A]'
              }`}
            />
            {errors.title && (
              <p className="mt-1 text-xs font-bold text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.title}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
              Notice Description <span className="text-rose-600">*</span>
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide complete, clear academic details including timings, venue, and instructions..."
              className={`w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border-2 bg-slate-50 focus:bg-yellow-50 focus:outline-none resize-y ${
                errors.description ? 'border-rose-500' : 'border-[#0F172A]'
              }`}
            />
            {errors.description && (
              <p className="mt-1 text-xs font-bold text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as NoticeCategory)}
                className="w-full px-3.5 py-2.5 text-sm font-bold rounded-xl border-2 border-[#0F172A] bg-white focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as NoticePriority)}
                className="w-full px-3.5 py-2.5 text-sm font-bold rounded-xl border-2 border-[#0F172A] bg-white focus:outline-none"
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
                Issuing Department
              </label>
              <select
                value={issuedBy}
                onChange={(e) => setIssuedBy(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-bold rounded-xl border-2 border-[#0F172A] bg-white focus:outline-none"
              >
                {DEPARTMENT_NAMES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
                Authorized Publisher
              </label>
              <input
                type="text"
                value={publisherName}
                onChange={(e) => setPublisherName(e.target.value)}
                placeholder="e.g., Dr. Meera Kulkarni (HOD)"
                className="w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border-2 border-[#0F172A] bg-slate-50 focus:bg-yellow-50 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
                Publication Date
              </label>
              <input
                type="date"
                value={publicationDate}
                onChange={(e) => setPublicationDate(e.target.value)}
                className="w-full px-3 py-2.5 text-sm font-bold rounded-xl border-2 border-[#0F172A] bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
                Valid Until
              </label>
              <input
                type="date"
                value={validUntil}
                onChange={(e) => setValidUntil(e.target.value)}
                className={`w-full px-3 py-2.5 text-sm font-bold rounded-xl border-2 bg-white focus:outline-none ${
                  errors.validUntil ? 'border-rose-500' : 'border-[#0F172A]'
                }`}
              />
              {errors.validUntil && (
                <p className="mt-1 text-[11px] font-bold text-rose-600">{errors.validUntil}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
                Verification Status
              </label>
              <select
                value={mode === 'update' ? 'Updated' : status}
                disabled={mode === 'update'}
                onChange={(e) => setStatus(e.target.value as NoticeStatus)}
                className="w-full px-3 py-2.5 text-sm font-bold rounded-xl border-2 border-[#0F172A] bg-white disabled:bg-slate-100 focus:outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
                Source / Reference
              </label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="e.g., Official Circular #DCA/2026-42"
                className="w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border-2 border-[#0F172A] bg-slate-50 focus:bg-yellow-50 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-[#0F172A] mb-1.5">
                Student Action Note
              </label>
              <input
                type="text"
                value={actionNote}
                onChange={(e) => setActionNote(e.target.value)}
                placeholder="e.g., Carry college ID card."
                className="w-full px-3.5 py-2.5 text-sm font-semibold rounded-xl border-2 border-[#0F172A] bg-slate-50 focus:bg-yellow-50 focus:outline-none"
              />
            </div>
          </div>

          {mode === 'create' && (
            <div className="p-4 rounded-2xl bg-yellow-100 border-2 border-[#0F172A]">
              <label className="block text-xs font-extrabold text-[#0F172A] mb-1">
                Does this notice supersede an earlier notice? (Optional)
              </label>
              <p className="text-[11px] font-semibold text-slate-700 mb-2">
                Auto-marks the older notice as <strong>Outdated</strong> with a recovery warning
                banner pointing to this new notice!
              </p>
              <select
                value={supersedesId}
                onChange={(e) => setSupersedesId(e.target.value)}
                className="w-full px-3 py-2 text-xs font-bold rounded-xl border-2 border-[#0F172A] bg-white focus:outline-none"
              >
                <option value="">None — Standalone notice</option>
                {activeSupersedeOptions.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.id} — {n.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t-2 border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="neo-btn px-4 py-2 text-sm font-extrabold text-[#0F172A] bg-white rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="neo-btn px-6 py-2.5 text-sm font-extrabold text-[#0F172A] bg-emerald-400 rounded-xl flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
