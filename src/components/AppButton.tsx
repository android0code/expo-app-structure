import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacityProps,
  View,
} from 'react-native';

import { COLORS, FONT_SIZE, RADIUS, SPACING } from '@/theme/tokens';

// ─── Types ────────────────────────────────────────────────────────────────────

/**
 * variant:
 *  - 'primary'  → brand purple fill (light screens)
 *  - 'dark'     → white fill, black text (dark screens)
 *  - 'outline'  → transparent + border
 *  - 'ghost'    → text only
 */
type ButtonVariant = 'primary' | 'dark' | 'outline' | 'ghost';

interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
}

// ─── Spinner color per variant ────────────────────────────────────────────────

const spinnerColor: Record<ButtonVariant, string> = {
  primary: COLORS.white,
  dark: '#000000',
  outline: COLORS.primary,
  ghost: COLORS.primary,
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function AppButton({
  title,
  variant = 'primary',
  isLoading = false,
  leftIcon,
  style,
  ...props
}: AppButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.base,
        styles[variant],
        props.disabled || isLoading ? styles.disabled : null,
        style,
      ]}
      activeOpacity={0.82}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color={spinnerColor[variant]} size="small" />
      ) : (
        <View style={styles.inner}>
          {leftIcon && <View style={styles.iconWrap}>{leftIcon}</View>}
          <Text style={[styles.text, styles[`text_${variant}` as keyof typeof styles]]}>
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  base: {
    height: 54,
    borderRadius: RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },

  // ── Variants ────────────────────────────────────────

  primary: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },

  dark: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },

  ghost: {
    backgroundColor: 'transparent',
  },

  disabled: {
    opacity: 0.5,
  },

  // ── Inner layout ───────────────────────────────────

  inner: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconWrap: {
    marginRight: SPACING.sm,
  },

  // ── Text ──────────────────────────────────────────

  text: {
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  text_primary: {
    color: COLORS.white,
  },

  text_dark: {
    color: '#000000',
  },

  text_outline: {
    color: COLORS.primary,
  },

  text_ghost: {
    color: COLORS.primary,
  },
} as any);
