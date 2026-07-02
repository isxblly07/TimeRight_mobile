import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { mockProfessionals } from '../data/mockData';

export default function ConfirmationScreen({ navigation, route }: any) {
  const { service, professional, date, time } = route.params || {};
  const pro = professional || mockProfessionals[0];
  const svc = service || { name: 'Corte Feminino', price: 80, duration: '60 min' };

  const rows = [
    { icon: 'content-cut', label: 'Serviço', value: svc.name },
    { icon: 'person', label: 'Profissional', value: pro.name || pro },
    { icon: 'calendar-today', label: 'Data', value: date || '2025-08-15' },
    { icon: 'schedule', label: 'Horário', value: time || '10:00' },
    { icon: 'timer', label: 'Duração', value: svc.duration || '60 min' },
    { icon: 'attach-money', label: 'Valor', value: `R$ ${svc.price || 80}` },
  ];

  return (
    <View style={styles.container}>
      <Header title="Confirmação" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.summaryCard}>
          <Text style={[Typography.h3, { marginBottom: Spacing.lg }]}>Resumo do Agendamento</Text>
          {rows.map((row, i) => (
            <View key={i} style={[styles.row, i < rows.length - 1 && styles.rowBorder]}>
              <View style={styles.rowIcon}>
                <MaterialIcons name={row.icon as any} size={18} color={Colors.lilac} />
              </View>
              <Text style={[Typography.body, { color: Colors.textSecondary, flex: 1 }]}>{row.label}</Text>
              <Text style={[Typography.h4, { textAlign: 'right' }]}>{row.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.paymentCard}>
          <Text style={[Typography.h4, { marginBottom: Spacing.md }]}>Forma de Pagamento</Text>
          <View style={styles.payRow}>
            <MaterialIcons name="pix" size={24} color="#32BCAD" />
            <Text style={[Typography.body, { marginLeft: 10 }]}>PIX</Text>
            <View style={styles.payCheck}>
              <MaterialIcons name="check" size={14} color={Colors.white} />
            </View>
          </View>
        </View>

        <Text style={[Typography.caption, { textAlign: 'center', color: Colors.textSecondary, marginTop: Spacing.md }]}>
          Ao confirmar, você concorda com nossa política de cancelamento.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <Button title="Confirmar Agendamento" onPress={() => navigation.navigate('BookingSuccess')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingBottom: 100 },
  summaryCard: { backgroundColor: Colors.white, borderRadius: Radius.lg, padding: Spacing.lg, ...Shadow.card, marginBottom: Spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  rowIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F3EEF8', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  paymentCard: { backgroundColor: Colors.white, borderRadius: Radius.lg, padding: Spacing.lg, ...Shadow.card },
  payRow: { flexDirection: 'row', alignItems: 'center' },
  payCheck: { marginLeft: 'auto', width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.lilac, alignItems: 'center', justifyContent: 'center' },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.lg, backgroundColor: Colors.background, borderTopWidth: 1, borderTopColor: Colors.border },
});
