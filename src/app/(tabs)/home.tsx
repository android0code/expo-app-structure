import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';

import { useAppSelector } from '@/hooks/redux';
import { useDrawer } from '@/components/DrawerContext';
import { useTheme } from '../../context/ThemeContext';
import { useAppContext } from '../../context/AppContext';
import { StatCard, ActivityItem } from '../../components/cards';



// ─── Screen ───────────────────────────────────────────────────────────────────

export default function HomeTab() {
  const { openDrawer } = useDrawer();
  const { colors, isDark } = useTheme();
  const { promptList } = useAppContext();
  const user = useAppSelector((s) => s.auth.user);

  return (
    <View style={[styles.flex, { backgroundColor: colors.bg }]}>
      {/* ── Header ── */}
      <View style={[styles.header, { backgroundColor: colors.header, borderBottomColor: colors.border }]}>
        <TouchableOpacity
          style={styles.hamburger}
          onPress={openDrawer}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={[styles.hamburgerIcon, { color: colors.text }]}>☰</Text>
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.text }]}>Dashboard</Text>

        {user?.avatar ? (
          <Image source={{ uri: user.avatar }} style={[styles.headerAvatar, { borderColor: colors.border }]} />
        ) : (
          <View style={[styles.headerAvatarFallback, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
            <Text style={[styles.headerAvatarLetter, { color: colors.text }]}>
              {user?.name?.charAt(0).toUpperCase() ?? '?'}
            </Text>
          </View>
        )}
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: colors.bg }}
      >
        {/* ── Welcome Card ── */}
        <View style={[styles.welcomeCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.welcomeLeft}>
            <Text style={[styles.welcomeGreet, { color: colors.text }]}>
              Hey, {user?.name?.split(' ')[0]} 👋
            </Text>
            <Text style={[styles.welcomeSub, { color: colors.textMuted }]}>
              Welcome back to your dashboard.
            </Text>
          </View>
          <View style={[styles.welcomeBadge, { backgroundColor: isDark ? '#FFFFFF' : colors.primary }]}>
            <Text style={[styles.welcomeBadgeText, { color: isDark ? '#000' : '#FFF' }]}>✦</Text>
          </View>
        </View>

        {/* ── Stats ── */}
        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Overview</Text>
        <View style={styles.statsRow}>
          <StatCard label="Role" value={user?.role ?? 'user'} color={colors.accent} />
          <StatCard label="Status" value="Active" color={colors.success} />
          <StatCard label="Points" value="240" color={colors.warning} />
        </View>

        {/* ── Activity ── */}
        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Recent Activity</Text>
        <View style={[styles.activityCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <ActivityItem
            icon="🔐"
            title="Signed in"
            subtitle="Just now"
            iconBg={isDark ? "#1A1A2E" : "#E7F5FF"}
          />
          <View style={[styles.activityDivider, { backgroundColor: colors.border }]} />
          <ActivityItem
            icon="👤"
            title="Profile created"
            subtitle={
              user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString('en-US', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })
                : '—'
            }
            iconBg={isDark ? "#1A2E1A" : "#EBFBEE"}
          />
          <View style={[styles.activityDivider, { backgroundColor: colors.border }]} />
          <ActivityItem
            icon="⭐"
            title="Welcome to MyApp"
            subtitle="You're all set!"
            iconBg={isDark ? "#2E2A1A" : "#FFF9DB"}
          />
        </View>

        {/* ── Prompts (Shared State) ── */}
        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Quick Prompts</Text>
        <View style={styles.promptsGrid}>
          {promptList.map((prompt) => (
            <TouchableOpacity
              key={prompt.id}
              style={[styles.promptCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              activeOpacity={0.7}
            >
              <Text style={[styles.promptText, { color: colors.text }]} numberOfLines={2}>
                {prompt.text}
              </Text>
              <Text style={[styles.promptDate, { color: colors.textDim }]}>
                {new Date(prompt.createdAt).toLocaleDateString()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Quick Actions ── */}
        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Quick Actions</Text>
        <View style={styles.actionsRow}>
          {[
            { icon: '👤', label: 'Profile' },
            { icon: '⚙️', label: 'Settings' },
            { icon: '🔔', label: 'Alerts' },
            { icon: '📊', label: 'Reports' },
          ].map((item) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.actionChip, { backgroundColor: colors.card, borderColor: colors.border }]}
              activeOpacity={0.7}
            >
              <Text style={styles.actionChipIcon}>{item.icon}</Text>
              <Text style={[styles.actionChipLabel, { color: colors.textMuted }]}>{item.label}</Text>
            </TouchableOpacity>
          ))}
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

  hamburger: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  hamburgerIcon: { fontSize: 22 },

  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },

  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
  },

  headerAvatarFallback: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerAvatarLetter: {
    fontWeight: '700',
    fontSize: 14,
  },

  scroll: {
    padding: 20,
    paddingBottom: 100,
  },

  welcomeCard: {
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  welcomeLeft: { flex: 1 },

  welcomeGreet: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
    letterSpacing: -0.3,
  },

  welcomeSub: {
    fontSize: 13,
    fontWeight: '500',
  },

  welcomeBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  welcomeBadgeText: {
    fontSize: 20,
    fontWeight: '900',
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },

  activityCard: {
    borderRadius: 18,
    paddingHorizontal: 16,
    marginBottom: 24,
    borderWidth: 1,
  },

  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 14,
  },

  activityIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activityTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },

  activitySub: { fontSize: 12 },

  activityDivider: {
    height: 1,
    marginLeft: 56,
  },

  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },

  actionChip: {
    flex: 1,
    minWidth: '40%',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
  },

  actionChipIcon: {
    fontSize: 22,
    marginBottom: 6,
  },

  actionChipLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  promptsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  promptCard: {
    width: '48%',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    justifyContent: 'space-between',
    minHeight: 100,
  },
  promptText: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  promptDate: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 8,
  },
});