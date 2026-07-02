import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Radius, Spacing } from '../theme';

interface InputProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: any;
  autoCapitalize?: any;
  icon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
}

export const Input: React.FC<InputProps> = ({
  placeholder, value, onChangeText, secureTextEntry,
  keyboardType, autoCapitalize = 'none', icon, rightIcon, onRightIconPress,
}) => (
  <View style={styles.container}>
    {icon && <MaterialIcons name={icon as any} size={20} color={Colors.textLight} style={styles.leftIcon} />}
    <TextInput
      style={[styles.input, icon && { paddingLeft: 44 }, rightIcon && { paddingRight: 44 }]}
      placeholder={placeholder}
      placeholderTextColor={Colors.textLight}
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      autoCapitalize={autoCapitalize}
    />
    {rightIcon && (
      <TouchableOpacity onPress={onRightIconPress} style={styles.rightIcon}>
        <MaterialIcons name={rightIcon as any} size={20} color={Colors.textLight} />
      </TouchableOpacity>
    )}
  </View>
);

export const SearchInput: React.FC<{ placeholder?: string; value: string; onChangeText: (t: string) => void }> = ({
  placeholder = 'Buscar serviços, profissionais...', value, onChangeText,
}) => (
  <View style={styles.searchContainer}>
    <MaterialIcons name="search" size={20} color={Colors.textLight} style={styles.leftIcon} />
    <TextInput
      style={[styles.input, { paddingLeft: 44 }]}
      placeholder={placeholder}
      placeholderTextColor={Colors.textLight}
      value={value}
      onChangeText={onChangeText}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 54,
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  searchContainer: {
    width: '100%',
    height: 50,
    backgroundColor: Colors.white,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    ...{
      shadowColor: '#CDB4DB',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 2,
    },
  },
  input: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: Colors.text,
  },
  leftIcon: { position: 'absolute', left: 14, zIndex: 1 },
  rightIcon: { position: 'absolute', right: 14, zIndex: 1 },
});
