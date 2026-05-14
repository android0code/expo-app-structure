import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';

import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { useTheme } from '../context/ThemeContext';
import { AppInput, AppButton } from '@/components';

export default function EditProfileScreen() {
  const { colors, isDark } = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [bio, setBio] = useState('Product Designer and Tech Enthusiast. Passionate about building beautiful mobile experiences.');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      router.back();
    }, 1000);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* ── Header ── */}
      <View style={[styles.header, { backgroundColor: colors.header, borderBottomColor: colors.border }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={[styles.backIcon, { color: colors.text }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Edit Profile</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Avatar Section ── */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrap}>
            {user?.avatar ? (
              <Image source={{ uri: user.avatar }} style={[styles.avatar, { borderColor: colors.border }]} />
            ) : (
              <View style={[styles.avatarFallback, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
                <Text style={[styles.avatarLetter, { color: colors.text }]}>
                  {user?.name?.charAt(0).toUpperCase() ?? '?'}
                </Text>
              </View>
            )}
            <TouchableOpacity style={[styles.editBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.editBadgeIcon}>📷</Text>
            </TouchableOpacity>
          </View>
          <Text style={[styles.changeText, { color: colors.primary }]}>Change Profile Photo</Text>
        </View>

        {/* ── Form ── */}
        <View style={styles.form}>
          <AppInput
            dark={isDark}
            label="Full Name"
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
          />

          <AppInput
            dark={isDark}
            label="Email Address"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <AppInput
            dark={isDark}
            label="Bio"
            placeholder="Tell us about yourself"
            value={bio}
            onChangeText={setBio}
            multiline
            numberOfLines={4}
            style={styles.bioInput}
          />
        </View>

        {/* ── Save Button ── */}
        <AppButton
          title="Save Changes"
          variant={isDark ? "dark" : "primary"}
          isLoading={isSaving}
          onPress={handleSave}
          style={styles.saveBtn}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },

  backBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  backIcon: { fontSize: 24, fontWeight: '600' },

  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },

  scroll: { padding: 24, paddingBottom: 60 },

  avatarSection: {
    alignItems: 'center',
    marginBottom: 32,
  },

  avatarWrap: {
    position: 'relative',
    marginBottom: 16,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
  },

  avatarFallback: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarLetter: {
    fontSize: 40,
    fontWeight: '800',
  },

  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'transparent', // Will be set by parent background usually
  },

  editBadgeIcon: { fontSize: 14 },

  changeText: {
    fontSize: 14,
    fontWeight: '700',
  },

  form: { marginBottom: 32 },

  bioInput: {
    height: 100,
    paddingTop: 14,
    textAlignVertical: 'top',
  },

  saveBtn: { marginTop: 8 },
});
