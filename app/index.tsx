import { Redirect } from 'expo-router';
import { useAppSelector } from '@/hooks/redux';

/**
 * Root index — redirects based on auth state.
 * Authenticated  → /home
 * Unauthenticated → /(auth)/login
 */
export default function IndexPage() {
  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  if (isAuthenticated) {
    return <Redirect href="/home" />;
  }

  return <Redirect href="/(auth)/login" />;
}