import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { router } from 'expo-router';

import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { logout } from '@/store/authSlice';
import { useDrawer } from '@/components/DrawerContext';
import { useTheme } from '../../context/ThemeContext';

// ─── Setting Row ──────────────────────────────────────────────────────────────

function SettingRow({
  icon,
  iconBg,
  label,
  subtitle,
  onPress,
  rightElement,
  danger,
}: {
  icon: string;
  iconBg?: string;
  label: string;
  subtitle?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  danger?: boolean;
}) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={styles.settingRow}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View style={[styles.settingIconWrap, { backgroundColor: iconBg ?? colors.cardAlt }]}>
        <Text style={styles.settingIcon}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.settingLabel, { color: colors.text }, danger && { color: colors.error }]}>
          {label}
        </Text>
        {subtitle ? (
          <Text style={[styles.settingSubtitle, { color: colors.textMuted }]}>{subtitle}</Text>
        ) : null}
      </View>
      {rightElement ?? <Text style={[styles.chevron, { color: colors.textDim }]}>›</Text>}
    </TouchableOpacity>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function SettingsTab() {
  const { openDrawer } = useDrawer();
  const { colors, isDark, toggleTheme } = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  const [notifications, setNotifications] = useState(true);
  const [analytics, setAnalytics] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    router.replace('/(auth)/login');
  };

  const switchProps = (value: boolean, onChange: (v: boolean) => void) => ({
    value,
    onValueChange: onChange,
    trackColor: { false: colors.border, true: isDark ? '#3D3D3D' : colors.primary + '44' },
    thumbColor: value ? (isDark ? colors.text : colors.primary) : colors.textDim,
    ios_backgroundColor: colors.border,
  });

  return (
    <View style={[styles.flex, { backgroundColor: colors.bg }]}>
      {/* ── Header ── */}
      <View style={[styles.header, { backgroundColor: colors.header, borderBottomColor: colors.border }]}>
        <TouchableOpacity style={styles.hamburger} onPress={openDrawer}>
          <Text style={[styles.hamburgerIcon, { color: colors.text }]}>☰</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: colors.bg }}
      >
        {/* ── Account ── */}
        <Text style={[styles.groupTitle, { color: colors.textMuted }]}>Account</Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SettingRow
            icon="👤"
            iconBg={isDark ? "#1A1A2E" : "#E7F5FF"}
            label={user?.name ?? 'Your Account'}
            subtitle={user?.email}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <SettingRow
            icon="🔒"
            iconBg={isDark ? "#1A2E1A" : "#EBFBEE"}
            label="Security & Privacy"
            subtitle="Password, 2FA"
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <SettingRow
            icon="💳"
            iconBg={isDark ? "#2E1A2E" : "#FFF0F6"}
            label="Subscription"
            subtitle={`${user?.role ?? 'Free'} plan`}
          />
        </View>

        {/* ── Preferences ── */}
        <Text style={[styles.groupTitle, { color: colors.textMuted }]}>Preferences</Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SettingRow
            icon="🔔"
            iconBg={isDark ? "#2E2A1A" : "#FFF9DB"}
            label="Push Notifications"
            subtitle="Alerts and reminders"
            rightElement={<Switch {...switchProps(notifications, setNotifications)} />}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <SettingRow
            icon="🌙"
            iconBg={isDark ? "#1A1A2E" : "#E7F5FF"}
            label="Dark Mode"
            subtitle={isDark ? "Currently active" : "Switch to dark"}
            rightElement={<Switch {...switchProps(isDark, toggleTheme)} />}
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <SettingRow
            icon="📊"
            iconBg={isDark ? "#1A2E2A" : "#E3FAFC"}
            label="Analytics"
            subtitle="Help improve the app"
            rightElement={<Switch {...switchProps(analytics, setAnalytics)} />}
          />
        </View>

        {/* ── About ── */}
        <Text style={[styles.groupTitle, { color: colors.textMuted }]}>About</Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SettingRow icon="📋" iconBg={isDark ? "#222" : "#F1F3F5"} label="Terms of Service" />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <SettingRow icon="🔏" iconBg={isDark ? "#222" : "#F1F3F5"} label="Privacy Policy" />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <SettingRow
            icon="ℹ️"
            iconBg={isDark ? "#222" : "#F1F3F5"}
            label="App Version"
            rightElement={
              <Text style={[styles.versionText, { color: colors.textMuted }]}>v1.0.0</Text>
            }
          />
        </View>

        {/* ── Sign Out ── */}
        <Text style={[styles.groupTitle, { color: colors.textMuted }]}>Account Actions</Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SettingRow
            icon="🚪"
            iconBg={isDark ? colors.errorBg : '#FFF5F5'}
            label="Sign Out"
            subtitle="You will be logged out"
            onPress={handleLogout}
            danger
          />
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  flex: { flex: 1 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 52,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },

  hamburger: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  hamburgerIcon: { fontSize: 22 },

  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },

  scroll: { padding: 20, paddingBottom: 100 },

  groupTitle: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 10,
    marginLeft: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  card: {
    borderRadius: 18,
    paddingHorizontal: 16,
    marginBottom: 24,
    borderWidth: 1,
  },

  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 14,
  },

  settingIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },

  settingIcon: { fontSize: 18 },

  settingLabel: {
    fontSize: 15,
    fontWeight: '600',
  },

  settingSubtitle: {
    fontSize: 12,
    marginTop: 1,
  },

  chevron: { fontSize: 22 },

  divider: { height: 1 },

  versionText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
