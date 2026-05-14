import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Modal,
  Image,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';

import { useDrawer } from '@/components/DrawerContext';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { logout } from '@/store/authSlice';
import { useTheme } from '../context/ThemeContext';
import { ROUTES } from '@/constants/routes';

const DRAWER_WIDTH = 280;
const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ─── Nav Items ────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: 'Home', icon: '🏠', route: ROUTES.HOME },
  { label: 'Profile', icon: '👤', route: ROUTES.PROFILE },
  { label: 'Settings', icon: '⚙️', route: ROUTES.SETTINGS },
] as const;

// ─── Component ────────────────────────────────────────────────────────────────

export default function DrawerOverlay() {
  const { isOpen, closeDrawer } = useDrawer();
  const { colors, isDark } = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isOpen) {
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          bounciness: 0,
          speed: 20,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -DRAWER_WIDTH,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isOpen]);

  const handleNavPress = (route: string) => {
    closeDrawer();
    setTimeout(() => router.push(route as any), 150);
  };

  const handleLogout = () => {
    closeDrawer();
    setTimeout(() => {
      dispatch(logout());
      router.replace(ROUTES.LOGIN);
    }, 150);
  };

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="none"
      onRequestClose={closeDrawer}
    >
      {/* Backdrop */}
      <TouchableWithoutFeedback onPress={closeDrawer}>
        <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]} />
      </TouchableWithoutFeedback>

      {/* Drawer Panel */}
      <Animated.View
        style={[
          styles.drawer,
          { backgroundColor: colors.bg, transform: [{ translateX: slideAnim }] },
        ]}
      >
        {/* ── User Header ── */}
        <View style={[styles.userHeader, { backgroundColor: colors.header, borderBottomColor: colors.border }]}>
          {user?.avatar ? (
            <Image source={{ uri: user.avatar }} style={[styles.avatar, { borderColor: colors.border }]} />
          ) : (
            <View style={[styles.avatarFallback, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.avatarLetter, { color: colors.text }]}>
                {user?.name?.charAt(0).toUpperCase() ?? '?'}
              </Text>
            </View>
          )}
          <Text style={[styles.userName, { color: colors.text }]} numberOfLines={1}>
            {user?.name ?? 'Guest'}
          </Text>
          <Text style={[styles.userEmail, { color: colors.textMuted }]} numberOfLines={1}>
            {user?.email ?? ''}
          </Text>
          <View style={[styles.rolePill, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
            <Text style={[styles.roleText, { color: colors.textMuted }]}>
              {user?.role?.toUpperCase() ?? 'USER'}
            </Text>
          </View>
        </View>

        {/* ── Divider ── */}
        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* ── Nav Items ── */}
        <View style={styles.navSection}>
          {NAV_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.navItem}
              activeOpacity={0.7}
              onPress={() => handleNavPress(item.route)}
            >
              <Text style={styles.navIcon}>{item.icon}</Text>
              <Text style={[styles.navLabel, { color: colors.text }]}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Logout ── */}
        <View style={styles.footer}>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <TouchableOpacity
            style={styles.logoutBtn}
            activeOpacity={0.7}
            onPress={handleLogout}
          >
            <Text style={styles.logoutIcon}>🚪</Text>
            <Text style={[styles.logoutText, { color: colors.error }]}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </Modal>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },

  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: DRAWER_WIDTH,
    shadowColor: '#000',
    shadowOffset: { width: 10, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 20,
  },

  userHeader: {
    paddingTop: 64,
    paddingBottom: 24,
    paddingHorizontal: 24,
    alignItems: 'flex-start',
    borderBottomWidth: 1,
  },

  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    marginBottom: 12,
  },

  avatarFallback: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  avatarLetter: {
    fontSize: 28,
    fontWeight: '800',
  },

  userName: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 2,
  },

  userEmail: {
    fontSize: 13,
    marginBottom: 12,
  },

  rolePill: {
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 20,
    borderWidth: 1,
  },

  roleText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },

  divider: {
    height: 1,
    marginHorizontal: 20,
  },

  navSection: {
    paddingTop: 16,
    flex: 1,
  },

  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginHorizontal: 8,
    marginBottom: 4,
  },

  navIcon: {
    fontSize: 20,
    marginRight: 16,
    width: 28,
    textAlign: 'center',
  },

  navLabel: {
    fontSize: 16,
    fontWeight: '600',
  },

  footer: {
    paddingBottom: 48,
  },

  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginHorizontal: 8,
    marginTop: 8,
  },

  logoutIcon: {
    fontSize: 20,
    marginRight: 16,
    width: 28,
    textAlign: 'center',
  },

  logoutText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
