import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

import { DrawerProvider } from '@/components/DrawerContext';
import { DrawerOverlay } from '@/components';
import { useTheme } from '../../context/ThemeContext';

// ─── Custom Tab Icon ──────────────────────────────────────────────────────────

function TabIcon({
  icon,
  label,
  focused,
}: {
  icon: string;
  label: string;
  focused: boolean;
}) {
  const { colors } = useTheme();

  return (
    <View style={styles.tabItem}>
      <Text style={[styles.tabIcon, focused && { color: colors.text, opacity: 1 }, !focused && { color: colors.textDim }]}>
        {icon}
      </Text>
      <Text
        style={[styles.tabLabel, { color: focused ? colors.text : colors.textMuted }]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

// ─── Layout ───────────────────────────────────────────────────────────────────

export default function TabsLayout() {
  const { colors, isDark } = useTheme();

  return (
    <DrawerProvider>
      <DrawerOverlay />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: [styles.tabBar, { backgroundColor: colors.bg, borderTopColor: colors.border }],
          tabBarShowLabel: false,
          tabBarItemStyle: styles.tabBarItem,
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon icon="🏠" label="Home" focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon icon="👤" label="Profile" focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon icon="⚙️" label="Settings" focused={focused} />
            ),
          }}
        />
      </Tabs>
    </DrawerProvider>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    height: 64,
    paddingTop: 0,
    paddingBottom: 0,
  },

  tabBarItem: {
    height: 64,
    paddingVertical: 0,
  },

  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 64,
    width: 80,
  },

  tabIcon: {
    fontSize: 20,
    lineHeight: 24,
    opacity: 0.35,
  },

  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
    lineHeight: 13,
    textAlign: 'center',
  },
});