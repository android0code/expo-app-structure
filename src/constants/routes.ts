/**
 * App Routes Constants
 * Centralized location for all navigation paths to avoid hardcoded strings.
 */
export const ROUTES = {
  // Auth
  LOGIN: '/(auth)/login' as const,
  SIGNUP: '/(auth)/signup' as const,
  FORGOT_PASSWORD: '/(auth)/forgot-password' as const,

  // Main Tabs
  HOME: '/(tabs)/home' as const,
  PROFILE: '/(tabs)/profile' as const,
  SETTINGS: '/(tabs)/settings' as const,

  // Stack Screens
  EDIT_PROFILE: '/edit-profile' as const,

  // Root
  ROOT: '/' as const,
};

export type AppRoute = typeof ROUTES[keyof typeof ROUTES];
