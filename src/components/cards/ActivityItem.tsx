import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

interface ActivityItemProps {
  icon: string;
  title: string;
  subtitle: string;
  iconBg?: string;
}

export default function ActivityItem({ icon, title, subtitle, iconBg }: ActivityItemProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.activityItem}>
      <View style={[styles.activityIconWrap, { backgroundColor: iconBg ?? colors.cardAlt }]}>
        <Text style={styles.activityIcon}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.activityTitle, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.activitySub, { color: colors.textMuted }]}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 16,
  },
  activityIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityIcon: {
    fontSize: 20,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  activitySub: {
    fontSize: 13,
    fontWeight: '500',
  },
});
