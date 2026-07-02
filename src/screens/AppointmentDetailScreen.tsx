import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { Toast } from '../components/Feedback';

export default function AppointmentDetailScreen({ navigation, route }: any) {
  const { appointment } = route.params;
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const statusColors: any = {
    upcoming: { bg: '#EEF6FF', text: '#4A90D9', label: 'Próximo' },
    completed: { bg: '#EDFAF4', text: '#2ECC71', label: 'Concluído' },
    cancelled: { bg: '#FFF0F0', text: '#E74C3C', label: 'Cancelado' },
  };
  const s = statusColors[appointment.status];

  const handleCancel = () => {
    setShowCancelModal(false);
    setShowToast(true);
    setTimeout(() => navigation.goBack(), 2500);
  };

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
          <Button title="Cancelar Agendamento" variant="outline" onPress={() => setShowCancelModal(true)} />
        )}
      </ScrollView>

      {/* Cancel Confirmation Modal */}
      <Modal visible={showCancelModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalIcon}>
              <MaterialIcons name="event-busy" size={32} color="#E74C3C" />
            </View>
            <Text style={[Typography.h3, { textAlign: 'center', marginTop: Spacing.md }]}>
              Cancelar Agendamento?
            </Text>
            <Text style={[Typography.body, { textAlign: 'center', color: Colors.textSecondary, marginTop: 8, lineHeight: 22 }]}>
              Tem certeza que deseja cancelar este agendamento? Esta ação não pode ser desfeita.
            </Text>
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.modalBtnOutline} onPress={() => setShowCancelModal(false)}>
                <Text style={[Typography.button, { color: Colors.lilac }]}>Manter</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalBtnDanger} onPress={handleCancel}>
                <Text style={[Typography.button, { color: Colors.white }]}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Toast
        message="Agendamento cancelado."
        type="error"
        visible={showToast}
        onHide={() => setShowToast(false)}
      />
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
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center', padding: Spacing.lg },
  modalCard: { backgroundColor: Colors.white, borderRadius: Radius.lg, padding: Spacing.xl, width: '100%', alignItems: 'center', ...Shadow.soft },
  modalIcon: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#FFF0F0', alignItems: 'center', justifyContent: 'center' },
  modalBtns: { flexDirection: 'row', gap: 12, marginTop: Spacing.xl, width: '100%' },
  modalBtnOutline: { flex: 1, height: 50, borderRadius: Radius.full, borderWidth: 1.5, borderColor: Colors.lilac, alignItems: 'center', justifyContent: 'center' },
  modalBtnDanger: { flex: 1, height: 50, borderRadius: Radius.full, backgroundColor: '#E74C3C', alignItems: 'center', justifyContent: 'center' },
});
