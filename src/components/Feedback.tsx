import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Radius, Shadow, Spacing, Typography } from '../theme';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  visible: boolean;
  onHide: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', visible, onHide }) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.delay(2500),
        Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]).start(() => onHide());
    }
  }, [visible]);

  if (!visible) return null;

  const icons: any = { success: 'check-circle', error: 'error', info: 'info' };
  const colors: any = { success: Colors.mint, error: Colors.error, info: Colors.blue };

  return (
    <Animated.View style={[styles.toast, { opacity, borderLeftColor: colors[type] }]}>
      <MaterialIcons name={icons[type]} size={20} color={colors[type]} />
      <Text style={[Typography.body, { marginLeft: 10, flex: 1 }]}>{message}</Text>
    </Animated.View>
  );
};

export const EmptyState: React.FC<{
  icon: string;
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ icon, title, subtitle, actionLabel, onAction }) => (
  <View style={styles.emptyContainer}>
    <View style={styles.emptyIconWrap}>
      <MaterialIcons name={icon as any} size={48} color={Colors.lilac} />
    </View>
    <Text style={[Typography.h3, { textAlign: 'center', marginTop: Spacing.md }]}>{title}</Text>
    <Text style={[Typography.body, { textAlign: 'center', color: Colors.textSecondary, marginTop: 8 }]}>{subtitle}</Text>
    {actionLabel && onAction && (
      <TouchableOpacity style={styles.emptyBtn} onPress={onAction}>
        <Text style={[Typography.button, { color: Colors.lilac }]}>{actionLabel}</Text>
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  toast: {
    position: 'absolute', bottom: 90, left: 20, right: 20,
    backgroundColor: Colors.white, borderRadius: Radius.md,
    padding: Spacing.md, flexDirection: 'row', alignItems: 'center',
    borderLeftWidth: 4, ...Shadow.soft, zIndex: 999,
  },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  emptyIconWrap: {
    width: 96, height: 96, borderRadius: 48, backgroundColor: '#F3EEF8',
    alignItems: 'center', justifyContent: 'center',
  },
  emptyBtn: {
    marginTop: Spacing.lg, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.sm,
    borderRadius: Radius.full, borderWidth: 1.5, borderColor: Colors.lilac,
  },
});
