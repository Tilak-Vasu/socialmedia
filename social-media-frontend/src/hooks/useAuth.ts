import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';

/**
 * A custom hook to conveniently get the current authentication state and user details.
 */
export const useAuth = () => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  
  return {
    isAuthenticated,
    user,
  };
};