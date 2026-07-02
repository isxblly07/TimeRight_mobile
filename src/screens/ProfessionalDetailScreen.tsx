import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { Button } from '../components/Button';
import { mockServices } from '../data/mockData';

const TOP_PAD = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 44;

export default function ProfessionalDetailScreen({ navigation, route }: any) {
  const { professional } = route.params;
  const [isFav, setIsFav] = useState(false);
  const proServices = mockServices.filter(s => s.professionalId === professional.id);
  const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#CDB4DB', '#A7C7E7']} style={styles.hero}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back-ios" size={20} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.favBtn} onPress={() => setIsFav(!isFav)}>
            <MaterialIcons name={isFav ? 'favorite' : 'favorite-border'} size={22} color={Colors.white} />
          </TouchableOpacity>
          <Image source={{ uri: professional.avatar }} style={styles.avatar} />
          <Text style={[Typography.h2, { color: Colors.white, marginTop: 12 }]}>{professional.name}</Text>
          <Text style={[Typography.body, { color: 'rgba(255,255,255,0.85)' }]}>{professional.specialty}</Text>
          <View style={styles.ratingRow}>
            <MaterialIcons name="star" size={16} color="#FFD700" />
            <Text style={[Typography.body, { color: Colors.white, marginLeft: 4, fontFamily: 'Poppins_600SemiBold' }]}>
              {professional.rating}
            </Text>
            <Text style={[Typography.body, { color: 'rgba(255,255,255,0.7)', marginLeft: 4 }]}>
              ({professional.reviews} avaliações)
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <Text style={[Typography.h4, { marginBottom: 8 }]}>Sobre</Text>
          <Text style={[Typography.body, { color: Colors.textSecondary, lineHeight: 22 }]}>{professional.bio}</Text>

          <Text style={[Typography.h4, { marginTop: Spacing.lg, marginBottom: Spacing.md }]}>Serviços</Text>
          {proServices.map(svc => (
            <TouchableOpacity
              key={svc.id}
              style={styles.svcRow}
              onPress={() => navigation.navigate('ServiceDetail', { service: svc })}
            >
              <View style={styles.svcIcon}>
                <MaterialIcons name={svc.icon as any} size={20} color={Colors.lilac} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={Typography.h4}>{svc.name}</Text>
                <Text style={Typography.caption}>{svc.duration}</Text>
              </View>
              <Text style={styles.svcPrice}>R$ {svc.price}</Text>
            </TouchableOpacity>
          ))}

          <Text style={[Typography.h4, { marginTop: Spacing.lg, marginBottom: Spacing.md }]}>Horários Disponíveis</Text>
          <View style={styles.slotsGrid}>
            {timeSlots.map(t => (
              <View key={t} style={styles.slot}>
                <Text style={styles.slotText}>{t}</Text>
              </View>
            ))}
          </View>
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Agendar com este Profissional"
          onPress={() => navigation.navigate('ChooseDate', { professional })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: TOP_PAD + 12, paddingBottom: 32, alignItems: 'center' },
  backBtn: { position: 'absolute', top: TOP_PAD + 12, left: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  favBtn: { position: 'absolute', top: TOP_PAD + 12, right: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: Colors.white },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  content: { padding: Spacing.lg },
  svcRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.card },
  svcIcon: { width: 40, height: 40, borderRadius: Radius.sm, backgroundColor: '#F3EEF8', alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
  svcPrice: { fontSize: 14, fontFamily: 'Poppins_700Bold', color: Colors.text },
  slotsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  slot: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: Radius.full, backgroundColor: '#F3EEF8', borderWidth: 1, borderColor: Colors.border },
  slotText: { fontSize: 13, fontFamily: 'Poppins_500Medium', color: Colors.text },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.lg, backgroundColor: Colors.background, borderTopWidth: 1, borderTopColor: Colors.border },
});
