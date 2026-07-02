import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Platform, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';

const TOP_PAD = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 12 : 56;

const menuItems = [
  { icon: 'person-outline', label: 'Dados Pessoais', screen: 'EditProfile', color: Colors.lilac },
  { icon: 'payment', label: 'Formas de Pagamento', screen: 'Payment', color: Colors.blue },
  { icon: 'history', label: 'Histórico', screen: 'History', color: Colors.mint },
  { icon: 'location-on', label: 'Endereços', screen: 'Settings', color: '#FFD9A0' },
  { icon: 'notifications-none', label: 'Notificações', screen: 'Notifications', color: Colors.lilac },
  { icon: 'help-outline', label: 'Ajuda & Suporte', screen: 'Support', color: Colors.blue },
  { icon: 'settings', label: 'Configurações', screen: 'Settings', color: Colors.gray },
];

export default function ProfileScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={['#F3EEF8', '#FAFAFA']} style={styles.header}>
        <View style={styles.avatarWrap}>
          <Image source={{ uri: 'https://i.pravatar.cc/150?img=47' }} style={styles.avatar} />
          <TouchableOpacity style={styles.editAvatarBtn} onPress={() => navigation.navigate('EditProfile')}>
            <MaterialIcons name="camera-alt" size={14} color={Colors.white} />
          </TouchableOpacity>
        </View>
        <Text style={Typography.h2}>Maria Silva</Text>
        <Text style={[Typography.body, { color: Colors.textSecondary }]}>maria@email.com</Text>
        <Text style={[Typography.bodySmall, { color: Colors.textLight }]}>+55 (11) 99999-9999</Text>

        <View style={styles.statsRow}>
          {[
            { label: 'Agendamentos', value: '12' },
            { label: 'Favoritos', value: '4' },
            { label: 'Avaliações', value: '8' },
          ].map((s, i) => (
            <View key={i} style={styles.statItem}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={Typography.caption}>{s.label}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>

      <View style={styles.menu}>
        {menuItems.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={styles.menuItem}
            onPress={() => navigation.navigate(item.screen)}
          >
            <View style={[styles.menuIcon, { backgroundColor: item.color + '20' }]}>
              <MaterialIcons name={item.icon as any} size={20} color={item.color} />
            </View>
            <Text style={[Typography.body, { flex: 1 }]}>{item.label}</Text>
            <MaterialIcons name="chevron-right" size={20} color={Colors.textLight} />
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={() => navigation.replace('Login')}>
          <View style={[styles.menuIcon, { backgroundColor: '#FFE5E5' }]}>
            <MaterialIcons name="logout" size={20} color="#E74C3C" />
          </View>
          <Text style={[Typography.body, { flex: 1, color: '#E74C3C' }]}>Sair</Text>
        </TouchableOpacity>
      </View>
      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: Spacing.lg, paddingTop: TOP_PAD, alignItems: 'center', paddingBottom: Spacing.xl },
  avatarWrap: { position: 'relative', marginBottom: Spacing.md },
  avatar: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: Colors.white },
  editAvatarBtn: { position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, backgroundColor: Colors.lilac, alignItems: 'center', justifyContent: 'center' },
  statsRow: { flexDirection: 'row', marginTop: Spacing.lg, gap: 32 },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: 20, fontFamily: 'Poppins_700Bold', color: Colors.text },
  menu: { padding: Spacing.lg },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.card },
  menuIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
  logoutItem: { marginTop: Spacing.sm },
});
