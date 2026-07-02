import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { Header } from '../components/Header';
import { Button } from '../components/Button';

export default function AppointmentDetailScreen({ navigation, route }: any) {
  const { appointment } = route.params;
  const statusColors: any = {
    upcoming: { bg: '#EEF6FF', text: '#4A90D9', label: 'Próximo' },
    completed: { bg: '#EDFAF4', text: '#2ECC71', label: 'Concluído' },
    cancelled: { bg: '#FFF0F0', text: '#E74C3C', label: 'Cancelado' },
  };
  const s = statusColors[appointment.status];

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <Header title="Detalhes" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.proRow}>
            <Image source={{ uri: appointment.professionalAvatar }} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={Typography.h3}>{appointment.service}</Text>
              <Text style={[Typography.body, { color: Colors.textSecondary }]}>{appointment.professional}</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: s.bg }]}>
              <Text style={[Typography.caption, { color: s.text, fontFamily: 'Poppins_600SemiBold' }]}>{s.label}</Text>
            </View>
          </View>

          {[
            { icon: 'calendar-today', label: 'Data', value: appointment.date },
            { icon: 'schedule', label: 'Horário', value: appointment.time },
            { icon: 'timer', label: 'Duração', value: appointment.duration },
            { icon: 'attach-money', label: 'Valor', value: `R$ ${appointment.price}` },
          ].map((row, i) => (
            <View key={i} style={[styles.row, i > 0 && styles.rowBorder]}>
              <MaterialIcons name={row.icon as any} size={18} color={Colors.lilac} />
              <Text style={[Typography.body, { color: Colors.textSecondary, flex: 1, marginLeft: 12 }]}>{row.label}</Text>
              <Text style={Typography.h4}>{row.value}</Text>
            </View>
          ))}
        </View>

        {appointment.status === 'completed' && (
          <Button title="Avaliar Atendimento" onPress={() => navigation.navigate('Review', { appointment })} />
        )}
        {appointment.status === 'upcoming' && (
          <Button title="Cancelar Agendamento" variant="outline" onPress={() => navigation.goBack()} />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.lg, gap: Spacing.md },
  card: { backgroundColor: Colors.white, borderRadius: Radius.lg, padding: Spacing.lg, ...Shadow.card },
  proRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.lg },
  avatar: { width: 56, height: 56, borderRadius: 28, marginRight: Spacing.md },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  rowBorder: { borderTopWidth: 1, borderTopColor: Colors.border },
});
