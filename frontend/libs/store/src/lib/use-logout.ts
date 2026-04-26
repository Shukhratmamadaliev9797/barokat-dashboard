import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useLogoutMutation } from '@frontend-nx2/api';
import { clearAuth } from './auth-slice.js';

/**
 * Hook to handle user logout (cookie-based auth)
 */
export function useLogout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logoutRequest] = useLogoutMutation();

  const logout = async (redirectTo = '/login') => {
    try {
      // Call backend logout endpoint to clear httpOnly cookies
      await logoutRequest().unwrap();
    } catch {
      // Ignore logout errors
    } finally {
      // Clear auth state from Redux
      dispatch(clearAuth());
      navigate(redirectTo);
    }
  };

  return logout;
}
