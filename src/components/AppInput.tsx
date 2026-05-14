import React, { forwardRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { COLORS, FONT_SIZE, RADIUS, SPACING } from '@/theme/tokens';

// ─── Dark theme tokens (inline so no external dep) ───────────────────────────

const DARK = {
  bg: '#1C1C1C',
  bgFocus: '#222222',
  border: '#2A2A2A',
  borderFocus: '#555555',
  text: '#FFFFFF',
  placeholder: '#555555',
  label: '#888888',
  error: '#FF4D4D',
  errorBg: '#1A0000',
};

// ─── Types ────────────────────────────────────────────────────────────────────

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  /** Set true for dark/black background screens */
  dark?: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

const AppInput = forwardRef<TextInput, AppInputProps>(
  ({ label, error, leftIcon, rightIcon, dark = false, style, ...props }, ref) => {
    const [focused, setFocused] = React.useState(false);

    // Pick style sets based on dark prop
    const containerStyle = dark
      ? [
          styles.inputContainer,
          darkStyles.inputContainer,
          focused && darkStyles.inputContainerFocused,
          !!error && darkStyles.inputContainerError,
        ]
      : [
          styles.inputContainer,
          focused && styles.inputContainerFocused,
          !!error && styles.inputContainerError,
        ];

    return (
      <View style={styles.wrapper}>
        {label ? (
          <Text style={[styles.label, dark && darkStyles.label]}>
            {label}
          </Text>
        ) : null}

        <View style={containerStyle}>
          {leftIcon && (
            <View style={styles.iconLeft}>{leftIcon}</View>
          )}

          <TextInput
            ref={ref}
            style={[
              styles.input,
              dark && darkStyles.input,
              leftIcon ? styles.inputWithLeft : null,
              style,
            ]}
            placeholderTextColor={dark ? DARK.placeholder : COLORS.gray400}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            {...props}
          />

          {rightIcon && (
            <View style={styles.iconRight}>{rightIcon}</View>
          )}
        </View>

        {error ? (
          <Text style={[styles.errorText, dark && darkStyles.errorText]}>
            {error}
          </Text>
        ) : null}
      </View>
    );
  }
);

AppInput.displayName = 'AppInput';

export default AppInput;

// ─── Light Styles (default) ───────────────────────────────────────────────────

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.md,
  },

  label: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    color: COLORS.gray700,
    marginBottom: 6,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray100,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },

  inputContainerFocused: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },

  inputContainerError: {
    borderColor: COLORS.error,
    backgroundColor: '#FFF5F5',
  },

  input: {
    flex: 1,
    height: 54,
    paddingHorizontal: SPACING.md,
    fontSize: FONT_SIZE.base,
    color: COLORS.black,
    fontWeight: '500',
  },

  inputWithLeft: {
    paddingLeft: SPACING.xs,
  },

  iconLeft: {
    paddingLeft: SPACING.md,
  },

  iconRight: {
    paddingRight: SPACING.md,
  },

  errorText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.error,
    marginTop: SPACING.xs,
    marginLeft: 2,
  },
});

// ─── Dark Styles (override) ───────────────────────────────────────────────────

const darkStyles = StyleSheet.create({
  label: {
    color: DARK.label,
  },

  inputContainer: {
    backgroundColor: DARK.bg,
    borderColor: DARK.border,
  },

  inputContainerFocused: {
    backgroundColor: DARK.bgFocus,
    borderColor: DARK.borderFocus,
    shadowColor: 'transparent',
    elevation: 0,
  },

  inputContainerError: {
    borderColor: DARK.error,
    backgroundColor: DARK.errorBg,
  },

  input: {
    color: DARK.text,
  },

  errorText: {
    color: DARK.error,
  },
});
