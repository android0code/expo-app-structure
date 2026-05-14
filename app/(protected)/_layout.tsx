import { Stack, Redirect } from 'expo-router';
import { useAppSelector } from '@/hooks/redux';

/**
 * Protected group layout.
 * If the user is NOT authenticated, redirect them to login.
 */
export default function ProtectedLayout() {
  const isAuthenticated = useAppSelector(
    (state) => state.auth.isAuthenticated
  );

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="home" />
    </Stack>
  );
}
