import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Radius, Shadow, Spacing, Typography } from '../theme';

export const ServiceCard: React.FC<{
  service: any;
  onPress: () => void;
  onBook: () => void;
}> = ({ service, onPress, onBook }) => (
  <TouchableOpacity style={styles.serviceCard} onPress={onPress} activeOpacity={0.85}>
    <View style={styles.serviceIconWrap}>
      <MaterialIcons name={service.icon as any} size={26} color={Colors.lilac} />
    </View>
    <View style={styles.serviceInfo}>
      <Text style={Typography.h4}>{service.name}</Text>
      <View style={styles.row}>
        <MaterialIcons name="schedule" size={12} color={Colors.textLight} />
        <Text style={[Typography.caption, { marginLeft: 3 }]}>{service.duration}</Text>
        <View style={[styles.dot]} />
        <MaterialIcons name="star" size={12} color="#FFD700" />
        <Text style={[Typography.caption, { marginLeft: 2 }]}>{service.rating}</Text>
      </View>
    </View>
    <View style={styles.serviceRight}>
      <Text style={styles.price}>R$ {service.price}</Text>
      <TouchableOpacity style={styles.bookBtn} onPress={onBook}>
        <Text style={styles.bookBtnText}>Agendar</Text>
      </TouchableOpacity>
    </View>
  </TouchableOpacity>
);

export const ProfessionalCard: React.FC<{
  professional: any;
  onPress: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
}> = ({ professional, onPress, onFavorite, isFavorite }) => (
  <TouchableOpacity style={styles.proCard} onPress={onPress} activeOpacity={0.85}>
    <Image source={{ uri: professional.avatar }} style={styles.proAvatar} />
    <View style={styles.proInfo}>
      <Text style={Typography.h4}>{professional.name}</Text>
      <Text style={[Typography.bodySmall, { color: Colors.lilac }]}>{professional.specialty}</Text>
      <View style={styles.row}>
        <MaterialIcons name="star" size={13} color="#FFD700" />
        <Text style={[Typography.bodySmall, { marginLeft: 3, fontFamily: 'Poppins_600SemiBold' }]}>{professional.rating}</Text>
        <Text style={[Typography.caption, { marginLeft: 4 }]}>({professional.reviews} avaliações)</Text>
      </View>
    </View>
    {onFavorite && (
      <TouchableOpacity onPress={onFavorite} style={styles.favBtn}>
        <MaterialIcons name={isFavorite ? 'favorite' : 'favorite-border'} size={20} color={isFavorite ? Colors.lilac : Colors.textLight} />
      </TouchableOpacity>
    )}
  </TouchableOpacity>
);

export const AppointmentCard: React.FC<{ appointment: any; onPress: () => void }> = ({ appointment, onPress }) => {
  const statusColors: any = {
    upcoming: { bg: '#EEF6FF', text: '#4A90D9', label: 'Próximo' },
    completed: { bg: '#EDFAF4', text: '#2ECC71', label: 'Concluído' },
    cancelled: { bg: '#FFF0F0', text: '#E74C3C', label: 'Cancelado' },
  };
  const s = statusColors[appointment.status];
  return (
    <TouchableOpacity style={styles.apptCard} onPress={onPress} activeOpacity={0.85}>
      <Image source={{ uri: appointment.professionalAvatar }} style={styles.apptAvatar} />
      <View style={styles.apptInfo}>
        <Text style={Typography.h4}>{appointment.service}</Text>
        <Text style={Typography.bodySmall}>{appointment.professional}</Text>
        <View style={styles.row}>
          <MaterialIcons name="calendar-today" size={12} color={Colors.textLight} />
          <Text style={[Typography.caption, { marginLeft: 3 }]}>{appointment.date} • {appointment.time}</Text>
        </View>
      </View>
      <View style={[styles.statusBadge, { backgroundColor: s.bg }]}>
        <Text style={[Typography.caption, { color: s.text, fontFamily: 'Poppins_600SemiBold' }]}>{s.label}</Text>
      </View>
    </TouchableOpacity>
  );
};

export const SkeletonCard: React.FC = () => (
  <View style={styles.skeleton}>
    <View style={styles.skeletonAvatar} />
    <View style={styles.skeletonContent}>
      <View style={[styles.skeletonLine, { width: '70%' }]} />
      <View style={[styles.skeletonLine, { width: '50%', marginTop: 6 }]} />
      <View style={[styles.skeletonLine, { width: '40%', marginTop: 6 }]} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  serviceCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white,
    borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm,
    ...Shadow.card,
  },
  serviceIconWrap: {
    width: 52, height: 52, borderRadius: Radius.md, backgroundColor: '#F3EEF8',
    alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md,
  },
  serviceInfo: { flex: 1 },
  serviceRight: { alignItems: 'flex-end' },
  price: { fontSize: 15, fontFamily: 'Poppins_700Bold', color: Colors.text, marginBottom: 6 },
  bookBtn: { backgroundColor: Colors.lilac, paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radius.full },
  bookBtnText: { fontSize: 11, fontFamily: 'Poppins_600SemiBold', color: Colors.white },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 3 },
  dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: Colors.textLight, marginHorizontal: 6 },
  proCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white,
    borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm,
    ...Shadow.card,
  },
  proAvatar: { width: 56, height: 56, borderRadius: 28, marginRight: Spacing.md },
  proInfo: { flex: 1 },
  favBtn: { padding: 4 },
  apptCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white,
    borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm,
    ...Shadow.card,
  },
  apptAvatar: { width: 48, height: 48, borderRadius: 24, marginRight: Spacing.md },
  apptInfo: { flex: 1 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full },
  skeleton: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white,
    borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm,
  },
  skeletonAvatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.gray, marginRight: Spacing.md },
  skeletonContent: { flex: 1 },
  skeletonLine: { height: 12, backgroundColor: Colors.gray, borderRadius: 6 },
});
