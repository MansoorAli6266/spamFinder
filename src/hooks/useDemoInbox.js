import { useCallback } from 'react';
import { useMutation } from '@tanstack/react-query';
import { DEMO_EMAILS } from '../api/mock/mockInbox';
import { DEMO_INBOX, STORAGE_KEYS } from '../utils/constants';
import { nameFromEmail } from '../utils/formatters';
import { useLocalStorage } from './useLocalStorage';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const NO_EMAILS = [];

/**
 * Simulated inbox sign-in. No real account is contacted: signing in just stores a demo session
 * locally and unlocks the built-in dummy emails.
 */
export const useDemoInbox = () => {
  const [session, setSession, clearSession] = useLocalStorage(
    STORAGE_KEYS.DEMO_INBOX_SESSION,
    null,
  );

  const signIn = useMutation({
    mutationKey: ['demo-inbox', 'sign-in'],
    mutationFn: async ({ email }) => {
      await wait(DEMO_INBOX.SIGN_IN_DELAY_MS);
      const address = email.trim().toLowerCase();
      return { email: address, name: nameFromEmail(address), signedInAt: new Date().toISOString() };
    },
    onSuccess: (newSession) => setSession(newSession),
  });

  const signOut = useCallback(() => {
    clearSession();
    signIn.reset();
  }, [clearSession, signIn]);

  return {
    session,
    isSignedIn: Boolean(session?.email),
    emails: session?.email ? DEMO_EMAILS : NO_EMAILS,
    signIn: signIn.mutate,
    isSigningIn: signIn.isPending,
    signOut,
  };
};
