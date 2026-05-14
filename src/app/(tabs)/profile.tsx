import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';

import { useAppSelector } from '@/hooks/redux';
import { router } from 'expo-router';
import { useDrawer } from '@/components/DrawerContext';
import { useTheme } from '../../context/ThemeContext';
import { ROUTES } from '@/constants/routes';

// ─── Info Row ─────────────────────────────────────────────────────────────────

function InfoRow({ label, value }: { label: string; value: string }) {
  const { colors } = useTheme();

  return (
    <View style={styles.infoRow}>
      <Text style={[styles.infoLabel, { color: colors.textMuted }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: colors.text }]} numberOfLines={1}>{value}</Text>
    </View>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function ProfileTab() {
  const { openDrawer } = useDrawer();
  const { colors, isDark } = useTheme();
  const user = useAppSelector((s) => s.auth.user);

  const roleColor = user?.role === 'admin' ? colors.primary : (user?.role === 'moderator' ? colors.success : colors.accent);

  return (
    <View style={[styles.flex, { backgroundColor: colors.bg }]}>
      {/* ── Header ── */}
      <View style={[styles.header, { backgroundColor: colors.header, borderBottomColor: colors.border }]}>
        <TouchableOpacity style={styles.hamburger} onPress={openDrawer}>
          <Text style={[styles.hamburgerIcon, { color: colors.text }]}>☰</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: colors.bg }}
      >
        {/* ── Avatar Card ── */}
        <View style={[styles.avatarCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {user?.avatar ? (
            <Image source={{ uri: user.avatar }} style={[styles.avatar, { borderColor: colors.border }]} />
          ) : (
            <View style={[styles.avatarFallback, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
              <Text style={[styles.avatarLetter, { color: colors.text }]}>
                {user?.name?.charAt(0).toUpperCase() ?? '?'}
              </Text>
            </View>
          )}

          <Text style={[styles.userName, { color: colors.text }]}>{user?.name}</Text>
          <Text style={[styles.userEmail, { color: colors.textMuted }]}>{user?.email}</Text>

          <View style={[styles.roleBadge, { borderColor: roleColor }]}>
            <Text style={[styles.roleText, { color: roleColor }]}>
              {user?.role?.toUpperCase()}
            </Text>
          </View>
        </View>

        {/* ── Account Info ── */}
        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Account Information</Text>
        <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <InfoRow label="Full Name" value={user?.name ?? '—'} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <InfoRow label="Email" value={user?.email ?? '—'} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <InfoRow label="Role" value={user?.role ?? '—'} />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <InfoRow
            label="Member Since"
            value={
              user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString('en-US', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })
                : '—'
            }
          />
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <InfoRow label="User ID" value={`#${user?.id ?? '—'}`} />
        </View>

        {/* ── Actions ── */}
        <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>Actions</Text>
        <View style={[styles.actionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {[
            { icon: '✏️', label: 'Edit Profile' },
            { icon: '🔒', label: 'Change Password' },
            { icon: '🔔', label: 'Notifications' },
          ].map((item, i, arr) => (
            <React.Fragment key={item.label}>
              <TouchableOpacity
                style={styles.actionRow}
                activeOpacity={0.7}
                onPress={() => {
                  if (item.label === 'Edit Profile') {
                    router.push(ROUTES.EDIT_PROFILE);
                  }
                }}
              >
                <View style={[styles.actionIconWrap, { backgroundColor: colors.cardAlt }]}>
                  <Text style={{ fontSize: 17 }}>{item.icon}</Text>
                </View>
                <Text style={[styles.actionLabel, { color: colors.text }]}>{item.label}</Text>
                <Text style={[styles.chevron, { color: colors.textDim }]}>›</Text>
              </TouchableOpacity>
              {i < arr.length - 1 && <View style={[styles.divider, { backgroundColor: colors.border }]} />}
            </React.Fragment>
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

  hamburger: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  hamburgerIcon: { fontSize: 22 },

  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },

  scroll: { padding: 20, paddingBottom: 100 },

  avatarCard: {
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
  },

  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    marginBottom: 14,
  },

  avatarFallback: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },

  avatarLetter: {
    fontSize: 32,
    fontWeight: '800',
  },

  userName: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },

  userEmail: {
    fontSize: 13,
    marginBottom: 14,
  },

  roleBadge: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },

  roleText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  infoCard: {
    borderRadius: 18,
    paddingHorizontal: 18,
    marginBottom: 24,
    borderWidth: 1,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },

  infoLabel: {
    fontSize: 13,
    fontWeight: '600',
    flexShrink: 0,
  },

  infoValue: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'capitalize',
    maxWidth: '60%',
    textAlign: 'right',
  },

  divider: { height: 1 },

  actionCard: {
    borderRadius: 18,
    paddingHorizontal: 18,
    borderWidth: 1,
    marginBottom: 40,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 14,
  },

  actionIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
  },

  chevron: { fontSize: 22 },
});
