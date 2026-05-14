import { Stack, Redirect } from 'expo-router';
import { useAppSelector } from '@/hooks/redux';

/**
 * Auth group layout.
 * If the user is already authenticated, redirect them away from auth screens.
 */
export default function AuthLayout() {
  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  if (isAuthenticated) {
    return <Redirect href="/home" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
    </Stack>
  );
}
