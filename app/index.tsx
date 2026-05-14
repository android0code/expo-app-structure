import { Redirect } from 'expo-router';
import { useAppSelector } from '@/hooks/redux';
import { ROUTES } from '@/constants/routes';

/**
 * Root entry point.
 * Redirects to home if already logged in, otherwise to login screen.
 */
export default function Index() {
  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  if (isAuthenticated) {
    return <Redirect href={ROUTES.HOME} />;
  }

  return <Redirect href={ROUTES.LOGIN} />;
}