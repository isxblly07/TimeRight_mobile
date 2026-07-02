import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme';
import { AppointmentCard } from '../components/Cards';
import { EmptyState } from '../components/Feedback';
import { mockAppointments } from '../data/mockData';

const TOP_PAD = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 12 : 56;

const tabs = ['Próximos', 'Concluídos', 'Cancelados'];
const statusMap: any = { 'Próximos': 'upcoming', 'Concluídos': 'completed', 'Cancelados': 'cancelled' };

export default function AppointmentsScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState('Próximos');
  const filtered = mockAppointments.filter(a => a.status === statusMap[activeTab]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={Typography.h2}>Meus Agendamentos</Text>
      </View>
      <View style={styles.tabs}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {filtered.length === 0 ? (
        <EmptyState
          icon="event-busy"
          title="Nenhum agendamento"
          subtitle={`Você não tem agendamentos ${activeTab.toLowerCase()} no momento.`}
          actionLabel="Agendar agora"
          onAction={() => navigation.navigate('Services')}
        />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={i => i.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <AppointmentCard
              appointment={item}
              onPress={() => navigation.navigate('AppointmentDetail', { appointment: item })}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: Spacing.lg, paddingTop: TOP_PAD, paddingBottom: Spacing.md },
  tabs: { flexDirection: 'row', paddingHorizontal: Spacing.lg, marginBottom: Spacing.md, gap: 8 },
  tab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: Radius.full, backgroundColor: Colors.white, borderWidth: 1.5, borderColor: Colors.border },
  tabActive: { backgroundColor: Colors.lilac, borderColor: Colors.lilac },
  tabText: { fontSize: 13, fontFamily: 'Poppins_500Medium', color: Colors.textSecondary },
  tabTextActive: { color: Colors.white, fontFamily: 'Poppins_600SemiBold' },
  list: { padding: Spacing.lg, paddingTop: 0 },
});
