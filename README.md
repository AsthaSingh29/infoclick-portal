# InfoClick – Unified College Academic Information Portal

> **All Your College Updates. One Click Away.**

InfoClick is a modern, light-theme, responsive web prototype designed for a **Design Thinking Assignment**. It demonstrates how college students can access verified academic announcements, search archived notices, track upcoming deadlines, and avoid confusion from outdated or conflicting information across scattered channels (such as WhatsApp groups, websites, and notice boards).

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (Bold Neo-Brutalist / Neo-Pop Bento Light Theme)
- **Clerk Authentication** (`@clerk/react` Core 3) with custom Neo-Brutalist styling
- **React Router v7**
- **Lucide React** icons
- **LocalStorage** for prototype notice/bookmark/reminder persistence

---

## Clerk Authentication Setup (Recommended)

InfoClick is wired with **real Clerk Authentication** (`<ClerkProvider>`, `<SignIn />`, `<SignUp />`, `<UserButton />`, and protected routes):

1. Create a free app at [dashboard.clerk.com](https://dashboard.clerk.com).
2. Copy your **Publishable Key** (`pk_test_...`).
3. Create `.env.local` in the project root (copied from `.env.example`):

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key_here
```

4. Restart `npm run dev`.

> **Without a Clerk key set yet:** The app gracefully displays a Neo-Brutalist **Local Preview Sign-In** on `/login` and `/signup` so you can immediately explore and test every screen. As soon as `VITE_CLERK_PUBLISHABLE_KEY` is added, it switches automatically to live Clerk Auth.

---

## How to Run Locally

```bash
npm install
npm run dev
```

Then open the local URL displayed in the terminal (default: `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

---

## Five Major Interactive Screens

1. **Student Dashboard (`/dashboard`)**
   - Dynamic greeting and today's date
   - Live statistics cards (Total Notices, New Updates, Upcoming Deadlines, Saved Notices)
   - Conflicting-notice alert banner linking directly to the unexpected situation demo
   - Important Announcements with quick category filter pills
   - Upcoming Deadlines, pinned Reminders, and Quick Access shortcuts

2. **Notice Details (`/notices/:id`)**
   - Complete announcement text, Notice ID, source reference, validity date, and tags
   - Structured examination schedule table & change summary for revised notices
   - Verification Information panel + **Check Issuing Department** modal
   - Actions: Save Notice, View Academic Calendar, Print Notice (`@media print` styled), Back to Notices
   - **Conflicting / Outdated Notice Warning Panel** with full recovery actions

3. **Search & Notice Archive (`/notices`)**
   - Live search across titles, descriptions, IDs, departments, and keywords
   - Category pills, Priority filter, Verification Status filter, Archive Period, Exact Date filter
   - Sort Newest / Oldest & Clear Filters
   - Dedicated empty state with Clear Search action
   - Includes older archived circulars (Sep / Oct 2026) and outdated notices

4. **Academic Calendar & Reminders (`/calendar`)**
   - Interactive monthly calendar grid (Dec 2026 & Jan 2027 pre-populated)
   - Color-coded event categories (Examination, Assignment, Workshop, Events, Holidays, Academic Updates)
   - Selected date detail drawer & upcoming events list with remaining days
   - **Save Reminder** toggle persisted in `localStorage`

5. **Admin Dashboard & Notice Publishing (`/admin`)**
   - Simulated role switching from the top navigation bar
   - Admin stats (Total Published, Active, Updated, Archived / Outdated)
   - Create / Edit / Mark-as-Updated notice modal with full field validation
   - Option to **supersede an existing notice**, automatically marking the older notice as `Outdated` and linking students to the new version
   - Archive / Restore lifecycle actions with confirmation dialogs

Plus a dedicated **Saved Notices & Reminders (`/saved`)** view.

---

## Prototype Demonstration Walkthrough

### Student Journey
1. Open InfoClick and land on **Dashboard** (`/dashboard`).
2. Review live statistics, Upcoming Deadlines, and Important Announcements.
3. Click **View Details** on any notice to inspect its verification badge and issuing authority.
4. Click **Save Notice** to bookmark it; confirm it appears in **Saved** (`/saved`).
5. Navigate to **Notices** (`/notices`), search for `"archive"` or `"project"`, filter by **Category / Priority / Status**, and clear filters.
6. Open **Academic Calendar** (`/calendar`), switch to January 2027 exams, select a date, and click **Save Reminder**.

### Unexpected Situation & Recovery (Conflicting Notice Scenario)
1. Click **Inspect Outdated Notice** from the amber banner on the Dashboard (or visit `/notices/IC-2026-001`).
2. Observe the **Outdated / Superseded** status and the warning panel:
   *"An updated version of this notice is available. Please refer to the latest verified announcement instead of the previous version."*
3. Click **View Previous Version** to expand the side-by-side comparison showing old vs revised dates and venues.
4. Click **Check Issuing Department** to verify the authorized college authority.
5. Click **View Latest Notice** to navigate to `/notices/IC-2026-010` displaying the **Updated** badge, latest publication date (`20 December 2026`), revised timetable, and summary of changes.

### Admin / Faculty Journey
1. Use the **Student / Admin** role switcher in the top navigation bar.
2. Click **Create New Notice** on `/admin`.
3. Fill in Title, Description, Category, Priority, Department, Dates, and click **Publish Notice**.
4. Optionally select an older notice under *"Does this notice supersede an earlier notice?"* to trigger the conflict-recovery warning automatically.
5. Switch back to **Student** mode and confirm the new notice appears immediately at the top of the **Student Dashboard** and **Notice Archive**.

---

## Prototype Scope Note

All academic notices, timetables, departments, and calendar events are **simulated sample data** stored locally in the browser (`localStorage`). Real college databases, SSO authentication, external email/SMS/WhatsApp notifications, and live ERP integrations are intentionally outside the scope of this Design Thinking prototype.

To reset sample data at any time, open the **Profile menu** (top-right) → **Reset Sample Data**.
