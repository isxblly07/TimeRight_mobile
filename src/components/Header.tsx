import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography } from '../theme';

export const Header: React.FC<{
  title: string;
  onBack?: () => void;
  rightIcon?: string;
  onRightPress?: () => void;
  subtitle?: string;
}> = ({ title, onBack, rightIcon, onRightPress, subtitle }) => (
  <View style={styles.header}>
    {onBack ? (
      <TouchableOpacity onPress={onBack} style={styles.backBtn}>
        <MaterialIcons name="arrow-back-ios" size={20} color={Colors.text} />
      </TouchableOpacity>
    ) : <View style={styles.placeholder} />}
    <View style={styles.titleWrap}>
      <Text style={Typography.h3}>{title}</Text>
      {subtitle && <Text style={Typography.caption}>{subtitle}</Text>}
    </View>
    {rightIcon ? (
      <TouchableOpacity onPress={onRightPress} style={styles.backBtn}>
        <MaterialIcons name={rightIcon as any} size={22} color={Colors.text} />
      </TouchableOpacity>
    ) : <View style={styles.placeholder} />}
  </View>
);

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 44;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm,
    paddingTop: STATUS_BAR_HEIGHT + Spacing.sm,
    backgroundColor: Colors.background,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  placeholder: { width: 40 },
  titleWrap: { alignItems: 'center' },
});
