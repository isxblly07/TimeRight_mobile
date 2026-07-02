import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { Header } from '../components/Header';
import { mockNotifications } from '../data/mockData';

const typeConfig: any = {
  confirmation: { icon: 'check-circle', color: Colors.mint },
  reminder: { icon: 'notifications', color: Colors.blue },
  promo: { icon: 'local-offer', color: Colors.lilac },
  cancellation: { icon: 'cancel', color: '#FFB3B3' },
};

export default function NotificationsScreen({ navigation }: any) {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markRead = (id: string) =>
    setNotifications(n => n.map(x => x.id === id ? { ...x, read: true } : x));

  return (
    <View style={styles.container}>
      <Header title="Notificações" onBack={() => navigation.goBack()} />
      <FlatList
        data={notifications}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const cfg = typeConfig[item.type];
          return (
            <TouchableOpacity
              style={[styles.card, !item.read && styles.cardUnread]}
              onPress={() => markRead(item.id)}
            >
              <View style={[styles.iconWrap, { backgroundColor: cfg.color + '20' }]}>
                <MaterialIcons name={cfg.icon as any} size={22} color={cfg.color} />
              </View>
              <View style={styles.textWrap}>
                <View style={styles.titleRow}>
                  <Text style={Typography.h4}>{item.title}</Text>
                  {!item.read && <View style={styles.unreadDot} />}
                </View>
                <Text style={[Typography.bodySmall, { color: Colors.textSecondary, marginTop: 2 }]} numberOfLines={2}>
                  {item.message}
                </Text>
                <Text style={[Typography.caption, { marginTop: 4 }]}>{item.time}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  list: { padding: Spacing.lg },
  card: { flexDirection: 'row', backgroundColor: Colors.white, borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.card },
  cardUnread: { borderLeftWidth: 3, borderLeftColor: Colors.lilac },
  iconWrap: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
  textWrap: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.lilac },
});
