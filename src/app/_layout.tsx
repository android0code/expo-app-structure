import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { View, ActivityIndicator } from 'react-native';

import { store } from '@/store';
import { ThemeProvider, useTheme } from '../context/ThemeContext';
import { AppContextProvider } from '../context/AppContext';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { initializeAuth } from '@/store/authSlice';

// ─── Inner Layout ─────────────────────────────────────────────────────────────

function AppContent() {
  const dispatch = useAppDispatch();
  const { colors, isLoaded: isThemeLoaded } = useTheme();
  const { isLoading: isAuthLoading } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(initializeAuth());
  }, [dispatch]);

  // Show a splash/loading state while checking storage
  if (!isThemeLoaded || isAuthLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

// ─── Root Layout ──────────────────────────────────────────────────────────────

export default function RootLayout() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppContextProvider>
          <AppContent />
        </AppContextProvider>
      </ThemeProvider>
    </Provider>
  );
}