import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { Header } from '../components/Header';
import { Button } from '../components/Button';

export default function ServiceDetailScreen({ navigation, route }: any) {
  const { service } = route.params;
  const reviews = [
    { id: '1', user: 'Carla M.', rating: 5, comment: 'Excelente serviço! Adorei o resultado.', date: '10/07/2025' },
    { id: '2', user: 'Fernanda L.', rating: 4, comment: 'Muito bom, profissional atenciosa.', date: '05/07/2025' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <Header title={service.name} onBack={() => navigation.goBack()} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#F3EEF8', '#EDE4F5']} style={styles.hero}>
          <View style={styles.heroIcon}>
            <MaterialIcons name={service.icon as any} size={64} color={Colors.lilac} />
          </View>
        </LinearGradient>

        <View style={styles.content}>
          <View style={styles.infoRow}>
            <View style={styles.infoChip}>
              <MaterialIcons name="schedule" size={14} color={Colors.lilac} />
              <Text style={styles.infoText}>{service.duration}</Text>
            </View>
            <View style={styles.infoChip}>
              <MaterialIcons name="star" size={14} color="#FFD700" />
              <Text style={styles.infoText}>{service.rating}</Text>
            </View>
            <View style={styles.infoChip}>
              <MaterialIcons name="label" size={14} color={Colors.mint} />
              <Text style={styles.infoText}>{service.category}</Text>
            </View>
          </View>

          <Text style={[Typography.h2, { marginBottom: 8 }]}>{service.name}</Text>
          <Text style={styles.price}>R$ {service.price}</Text>

          <Text style={[Typography.h4, { marginTop: Spacing.lg, marginBottom: 8 }]}>Descrição</Text>
          <Text style={[Typography.body, { color: Colors.textSecondary, lineHeight: 22 }]}>
            Serviço profissional realizado com produtos de alta qualidade. Nossa equipe é especializada para garantir o melhor resultado para você.
          </Text>

          <Text style={[Typography.h4, { marginTop: Spacing.lg, marginBottom: Spacing.md }]}>Avaliações</Text>
          {reviews.map(r => (
            <View key={r.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <View style={styles.reviewAvatar}>
                  <Text style={styles.reviewAvatarText}>{r.user[0]}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={Typography.h4}>{r.user}</Text>
                  <View style={{ flexDirection: 'row' }}>
                    {[1,2,3,4,5].map(s => (
                      <MaterialIcons key={s} name="star" size={12} color={s <= r.rating ? '#FFD700' : Colors.gray} />
                    ))}
                  </View>
                </View>
                <Text style={Typography.caption}>{r.date}</Text>
              </View>
              <Text style={[Typography.body, { color: Colors.textSecondary, marginTop: 8 }]}>{r.comment}</Text>
            </View>
          ))}
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button title="Agendar Agora" onPress={() => navigation.navigate('ChooseDate', { service })} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { height: 200, alignItems: 'center', justifyContent: 'center' },
  heroIcon: { width: 120, height: 120, borderRadius: 60, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center', ...Shadow.soft },
  content: { padding: Spacing.lg },
  infoRow: { flexDirection: 'row', gap: 10, marginBottom: Spacing.md },
  infoChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3EEF8', paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radius.full },
  infoText: { fontSize: 12, fontFamily: 'Poppins_500Medium', color: Colors.text, marginLeft: 4 },
  price: { fontSize: 28, fontFamily: 'Poppins_700Bold', color: Colors.lilac },
  reviewCard: { backgroundColor: Colors.white, borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.card },
  reviewHeader: { flexDirection: 'row', alignItems: 'center' },
  reviewAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.lilac, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  reviewAvatarText: { color: Colors.white, fontFamily: 'Poppins_600SemiBold', fontSize: 14 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.lg, backgroundColor: Colors.background, borderTopWidth: 1, borderTopColor: Colors.border },
});
