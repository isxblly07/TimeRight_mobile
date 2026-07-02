import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Radius, Shadow, Typography, Spacing } from '../theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title, onPress, variant = 'primary', size = 'md',
  loading, disabled, icon, fullWidth = true,
}) => {
  const heights = { sm: 40, md: 52, lg: 58 };
  const fontSizes = { sm: 13, md: 15, lg: 16 };

  if (variant === 'primary') {
    return (
      <TouchableOpacity onPress={onPress} disabled={disabled || loading} style={[fullWidth && { width: '100%' }]}>
        <LinearGradient
          colors={['#D4BBEA', '#CDB4DB', '#B8A0CC']}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          style={[styles.base, { height: heights[size], opacity: disabled ? 0.5 : 1 }, Shadow.soft]}
        >
          {loading ? <ActivityIndicator color="#fff" /> : (
            <View style={styles.row}>
              {icon && <View style={{ marginRight: 8 }}>{icon}</View>}
              <Text style={[Typography.button, { fontSize: fontSizes[size] }]}>{title}</Text>
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'outline') {
    return (
      <TouchableOpacity
        onPress={onPress} disabled={disabled || loading}
        style={[styles.base, styles.outline, { height: heights[size], opacity: disabled ? 0.5 : 1 }, fullWidth && { width: '100%' }]}
      >
        <View style={styles.row}>
          {icon && <View style={{ marginRight: 8 }}>{icon}</View>}
          <Text style={[Typography.button, { fontSize: fontSizes[size], color: Colors.lilac }]}>{title}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  if (variant === 'secondary') {
    return (
      <TouchableOpacity
        onPress={onPress} disabled={disabled || loading}
        style={[styles.base, styles.secondary, { height: heights[size], opacity: disabled ? 0.5 : 1 }, fullWidth && { width: '100%' }]}
      >
        <Text style={[Typography.button, { fontSize: fontSizes[size], color: Colors.lilac }]}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} disabled={disabled || loading} style={[fullWidth && { width: '100%' }]}>
      <Text style={[Typography.button, { fontSize: fontSizes[size], color: Colors.lilac }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: { borderRadius: Radius.full, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.lg },
  outline: { borderWidth: 1.5, borderColor: Colors.lilac, backgroundColor: 'transparent' },
  secondary: { backgroundColor: '#F3EEF8' },
  row: { flexDirection: 'row', alignItems: 'center' },
});
