import type { ComponentProps } from 'react';
import type { ClerkProvider } from '@clerk/clerk-react';

type ClerkAppearance = ComponentProps<typeof ClerkProvider>['appearance'];

export const CLERK_PUBLISHABLE_KEY =
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY?.trim() ?? '';

export const isClerkConfigured =
  /^pk_(test|live)_[A-Za-z0-9+/=_-]{10,}$/.test(CLERK_PUBLISHABLE_KEY) &&
  !CLERK_PUBLISHABLE_KEY.includes('your_clerk_publishable_key');

/**
 * Resolves an app route path with Vite's BASE_URL so Clerk redirects work
 * both locally ("/login") and on GitHub Pages ("/infoclick-portal/login").
 */
export function appPath(route: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const cleanRoute = route.startsWith('/') ? route : `/${route}`;
  return `${base}${cleanRoute}`;
}

/**
 * Custom Neo-Brutalist / Neo-Pop appearance matching InfoClick's bold light theme.
 */
export const clerkNeoAppearance: ClerkAppearance = {
  variables: {
    colorPrimary: '#2563EB',
    colorText: '#0F172A',
    colorTextSecondary: '#475569',
    colorBackground: '#FFFFFF',
    colorInputBackground: '#F8FAFC',
    colorInputText: '#0F172A',
    colorDanger: '#F43F5E',
    colorSuccess: '#10B981',
    borderRadius: '0.85rem',
    fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
    fontFamilyButtons: '"Space Grotesk", "Plus Jakarta Sans", system-ui, sans-serif',
  },
  elements: {
    rootBox: 'w-full',
    card: 'border-2 border-[#0F172A] shadow-[6px_6px_0px_#0F172A] rounded-3xl bg-white',
    headerTitle: 'font-bold text-[#0F172A] text-2xl tracking-tight',
    headerSubtitle: 'text-slate-600 font-medium text-sm',
    socialButtonsBlockButton:
      'border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform bg-white text-[#0F172A] font-bold rounded-xl',
    formButtonPrimary:
      'border-2 border-[#0F172A] shadow-[3px_3px_0px_#0F172A] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 transition-all bg-[#2563EB] hover:bg-blue-700 text-white font-extrabold rounded-xl',
    formFieldInput:
      'border-2 border-[#0F172A] rounded-xl bg-slate-50 focus:bg-yellow-50 focus:border-[#0F172A] focus:ring-0 font-semibold text-[#0F172A]',
    formFieldLabel: 'text-xs font-extrabold uppercase tracking-wide text-[#0F172A]',
    footerActionLink: 'text-[#2563EB] font-extrabold hover:underline',
    identityPreview: 'border-2 border-[#0F172A] rounded-xl bg-yellow-100',
    dividerLine: 'bg-[#0F172A]/20',
    dividerText: 'text-xs font-extrabold uppercase text-slate-500',
    userButtonAvatarBox: 'w-9 h-9 border-2 border-[#0F172A] shadow-[2px_2px_0px_#0F172A]',
    userButtonPopoverCard: 'border-2 border-[#0F172A] shadow-[5px_5px_0px_#0F172A] rounded-2xl',
    badge: 'border border-[#0F172A] bg-yellow-300 text-[#0F172A] font-extrabold',
  },
};
