import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useClerk, useUser } from '@clerk/clerk-react';
import { appPath, isClerkConfigured } from '../config/clerkConfig';

export interface AuthUser {
  id: string;
  fullName: string;
  firstName: string;
  email: string;
  imageUrl?: string;
  metadataRole?: 'student' | 'admin';
  provider: 'clerk' | 'preview';
}

interface AuthContextValue {
  isLoaded: boolean;
  isSignedIn: boolean;
  isClerkConfigured: boolean;
  user: AuthUser | null;
  signOut: () => Promise<void>;
  previewSignIn: (payload: {
    fullName: string;
    email: string;
    role: 'student' | 'admin';
  }) => void;
}

const PREVIEW_AUTH_KEY = 'infoclick_preview_auth_v1';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ClerkAuthBridge: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoaded, isSignedIn, user } = useUser();
  const { signOut: clerkSignOut } = useClerk();

  const mappedUser: AuthUser | null =
    isSignedIn && user
      ? {
          id: user.id,
          fullName:
            user.fullName ||
            [user.firstName, user.lastName].filter(Boolean).join(' ') ||
            user.username ||
            'InfoClick User',
          firstName:
            user.firstName ||
            user.username ||
            user.primaryEmailAddress?.emailAddress?.split('@')[0] ||
            'Student',
          email: user.primaryEmailAddress?.emailAddress ?? '',
          imageUrl: user.imageUrl,
          metadataRole:
            (user.publicMetadata?.role as 'student' | 'admin' | undefined) === 'admin'
              ? 'admin'
              : 'student',
          provider: 'clerk',
        }
      : null;

  const signOut = useCallback(async () => {
    await clerkSignOut({ redirectUrl: appPath('/login') });
  }, [clerkSignOut]);

  const previewSignIn = useCallback(() => {
    // No-op when real Clerk is active
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoaded,
        isSignedIn: Boolean(isSignedIn),
        isClerkConfigured: true,
        user: mappedUser,
        signOut,
        previewSignIn,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const PreviewAuthBridge: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = window.localStorage.getItem(PREVIEW_AUTH_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(PREVIEW_AUTH_KEY, JSON.stringify(user));
      } else {
        window.localStorage.removeItem(PREVIEW_AUTH_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  const previewSignIn = useCallback(
    (payload: { fullName: string; email: string; role: 'student' | 'admin' }) => {
      const cleanName = payload.fullName.trim() || payload.email.split('@')[0] || 'Student';
      setUser({
        id: `preview-${Date.now()}`,
        fullName: cleanName,
        firstName: cleanName.split(' ')[0],
        email: payload.email.trim(),
        metadataRole: payload.role,
        provider: 'preview',
      });
    },
    []
  );

  const signOut = useCallback(async () => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoaded: true,
        isSignedIn: Boolean(user),
        isClerkConfigured: false,
        user,
        signOut,
        previewSignIn,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  if (isClerkConfigured) {
    return <ClerkAuthBridge>{children}</ClerkAuthBridge>;
  }
  return <PreviewAuthBridge>{children}</PreviewAuthBridge>;
};

export function useAuthInfo() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthInfo must be used inside AuthProvider');
  return ctx;
}
