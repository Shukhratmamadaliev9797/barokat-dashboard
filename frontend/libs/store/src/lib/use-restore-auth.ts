import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useMeQuery } from '@frontend-nx2/api';
import type { User } from '@frontend-nx2/interfaces';
import { setAuth, clearAuth } from './auth-slice.js';

/**
 * Hook to restore authentication state from cookies on app mount.
 * Automatically fetches user data via /me using HTTP-only cookies.
 */
export function useRestoreAuth(
  onAuthError?: (message: string) => void,
  options?: { enabled?: boolean; suppressErrors?: boolean },
) {
  const dispatch = useDispatch();
  const user = useSelector(
    (state: { auth?: { user: unknown } }) => state.auth?.user,
  );
  const lastErrorRef = useRef<unknown>(null);
  const enabled = options?.enabled ?? true;
  const suppressErrors = options?.suppressErrors ?? false;
  // Skip the query if we already have a user
  const { data, error, isLoading } = useMeQuery(undefined, {
    skip: !enabled || !!user,
  });

  useEffect(() => {
    if (!enabled) {
      return;
    }

    if (data) {
      // Restore user state from /me endpoint (cookies handle auth)
      dispatch(setAuth({ user: data as User }));
    }
  }, [data, dispatch, enabled]);

  useEffect(() => {
    if (!enabled) {
      lastErrorRef.current = null;
      return;
    }

    if (!error) {
      lastErrorRef.current = null;
      return;
    }

    if (lastErrorRef.current === error) {
      return;
    }

    lastErrorRef.current = error;
    {
      // If /me fails, clear everything
      dispatch(clearAuth());

      // Show toast notification if callback provided
      if (onAuthError && !suppressErrors) {
        const errorMessage =
          'status' in error && error.status === 401
            ? 'Session expired. Please log in again.'
            : 'Authentication failed. Please try again.';
        onAuthError(errorMessage);
      }
    }
  }, [error, dispatch, onAuthError, enabled, suppressErrors]);

  return { isLoading: enabled ? isLoading : false, isAuthenticated: !!user };
}
