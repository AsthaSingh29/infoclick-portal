import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/clerk-react';
import './index.css';
import App from './App';
import {
  appPath,
  CLERK_PUBLISHABLE_KEY,
  clerkNeoAppearance,
  isClerkConfigured,
} from './config/clerkConfig';

const rootEl = document.getElementById('root')!;

createRoot(rootEl).render(
  <StrictMode>
    {isClerkConfigured ? (
      <ClerkProvider
        publishableKey={CLERK_PUBLISHABLE_KEY}
        afterSignOutUrl={appPath('/login')}
        appearance={clerkNeoAppearance}
      >
        <App />
      </ClerkProvider>
    ) : (
      <App />
    )}
  </StrictMode>
);
