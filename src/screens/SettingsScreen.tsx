import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { Header } from '../components/Header';

export default function SettingsScreen({ navigation }: any) {
  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: true,
    emailNotif: true,
    smsNotif: false,
    biometric: true,
  });

  const toggle = (key: string) => setSettings(s => ({ ...s, [key]: !s[key as keyof typeof s] }));

  const sections = [
    {
      title: 'Aparência',
      items: [
        { icon: 'dark-mode', label: 'Tema Escuro', key: 'darkMode', type: 'switch' },
        { icon: 'language', label: 'Idioma', value: 'Português', type: 'nav' },
      ],
    },
    {
      title: 'Notificações',
      items: [
        { icon: 'notifications', label: 'Notificações Push', key: 'notifications', type: 'switch' },
        { icon: 'email', label: 'Notificações por E-mail', key: 'emailNotif', type: 'switch' },
        { icon: 'sms', label: 'Notificações por SMS', key: 'smsNotif', type: 'switch' },
      ],
    },
    {
      title: 'Segurança',
      items: [
        { icon: 'fingerprint', label: 'Biometria', key: 'biometric', type: 'switch' },
        { icon: 'lock', label: 'Alterar Senha', type: 'nav' },
        { icon: 'privacy-tip', label: 'Privacidade', type: 'nav' },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <Header title="Configurações" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        {sections.map((section, si) => (
          <View key={si} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.card}>
              {section.items.map((item: any, ii) => (
                <View key={ii} style={[styles.row, ii > 0 && styles.rowBorder]}>
                  <View style={styles.iconWrap}>
                    <MaterialIcons name={item.icon as any} size={20} color={Colors.lilac} />
                  </View>
                  <Text style={[Typography.body, { flex: 1 }]}>{item.label}</Text>
                  {item.type === 'switch' ? (
                    <Switch
                      value={settings[item.key as keyof typeof settings] as boolean}
                      onValueChange={() => toggle(item.key)}
                      trackColor={{ false: Colors.gray, true: Colors.lilac + '80' }}
                      thumbColor={settings[item.key as keyof typeof settings] ? Colors.lilac : Colors.white}
                    />
                  ) : (
                    <View style={styles.navRight}>
                      {item.value && <Text style={Typography.caption}>{item.value}</Text>}
                      <MaterialIcons name="chevron-right" size={20} color={Colors.textLight} />
                    </View>
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg },
  section: { marginBottom: Spacing.lg },
  sectionTitle: { fontSize: 12, fontFamily: 'Poppins_600SemiBold', color: Colors.textSecondary, textTransform: 'uppercase', letterSpacing: 1, marginBottom: Spacing.sm },
  card: { backgroundColor: Colors.white, borderRadius: Radius.md, ...Shadow.card },
  row: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md },
  rowBorder: { borderTopWidth: 1, borderTopColor: Colors.border },
  iconWrap: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F3EEF8', alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
  navRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
