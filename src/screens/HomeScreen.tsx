import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Platform, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { SearchInput } from '../components/Input';
import { ProfessionalCard, SkeletonCard } from '../components/Cards';
import { mockProfessionals, mockServices, mockAppointments, categories } from '../data/mockData';

const TOP_PAD = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 12 : 56;

export default function HomeScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [loading] = useState(false);

  const upcoming = mockAppointments.filter(a => a.status === 'upcoming');

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient colors={['#F3EEF8', '#FAFAFA']} style={[styles.headerGrad, { paddingTop: TOP_PAD }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={[Typography.body, { color: Colors.textSecondary }]}>Olá, bem-vindo 👋</Text>
            <Text style={Typography.h2}>Maria Silva</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Notifications')} style={styles.notifBtn}>
            <MaterialIcons name="notifications-none" size={24} color={Colors.text} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>
        <SearchInput value={search} onChangeText={setSearch} />
      </LinearGradient>

      <View style={styles.content}>
        {/* Categories */}
        <Text style={[Typography.h3, { marginBottom: Spacing.md }]}>Categorias</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.lg }}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.catChip, selectedCat === cat.id && styles.catChipActive]}
              onPress={() => setSelectedCat(selectedCat === cat.id ? '' : cat.id)}
            >
              <MaterialIcons name={cat.icon as any} size={18} color={selectedCat === cat.id ? Colors.white : Colors.lilac} />
              <Text style={[styles.catText, selectedCat === cat.id && { color: Colors.white }]}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Banner */}
        <LinearGradient colors={['#CDB4DB', '#A7C7E7']} style={styles.banner}>
          <View>
            <Text style={[Typography.h3, { color: Colors.white }]}>20% OFF</Text>
            <Text style={[Typography.body, { color: 'rgba(255,255,255,0.9)' }]}>Em coloração essa semana!</Text>
            <TouchableOpacity style={styles.bannerBtn}>
              <Text style={[Typography.caption, { color: Colors.lilac, fontFamily: 'Poppins_600SemiBold' }]}>Aproveitar</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.bannerEmoji}>💇‍♀️</Text>
        </LinearGradient>

        {/* Upcoming */}
        {upcoming.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={Typography.h3}>Próximos Agendamentos</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Appointments')}>
                <Text style={[Typography.bodySmall, { color: Colors.lilac }]}>Ver todos</Text>
              </TouchableOpacity>
            </View>
            {upcoming.map(apt => (
              <TouchableOpacity key={apt.id} style={styles.upcomingCard} onPress={() => navigation.navigate('Appointments')}>
                <Image source={{ uri: apt.professionalAvatar }} style={styles.upcomingAvatar} />
                <View style={{ flex: 1 }}>
                  <Text style={Typography.h4}>{apt.service}</Text>
                  <Text style={Typography.bodySmall}>{apt.professional}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 3 }}>
                    <MaterialIcons name="calendar-today" size={12} color={Colors.lilac} />
                    <Text style={[Typography.caption, { marginLeft: 4 }]}>{apt.date} • {apt.time}</Text>
                  </View>
                </View>
                <Text style={styles.upcomingPrice}>R$ {apt.price}</Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        {/* Featured Professionals */}
        <View style={styles.sectionHeader}>
          <Text style={Typography.h3}>Profissionais em Destaque</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Professionals')}>
            <Text style={[Typography.bodySmall, { color: Colors.lilac }]}>Ver todos</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: Spacing.lg }}>
          {mockProfessionals.filter(p => p.available).map(pro => (
            <TouchableOpacity
              key={pro.id}
              style={styles.proCard}
              onPress={() => navigation.navigate('ProfessionalDetail', { professional: pro })}
            >
              <Image source={{ uri: pro.avatar }} style={styles.proAvatar} />
              <Text style={[Typography.h4, { textAlign: 'center', marginTop: 8 }]} numberOfLines={1}>{pro.name}</Text>
              <Text style={[Typography.caption, { color: Colors.lilac, textAlign: 'center' }]} numberOfLines={1}>{pro.specialty}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                <MaterialIcons name="star" size={12} color="#FFD700" />
                <Text style={[Typography.caption, { marginLeft: 3, fontFamily: 'Poppins_600SemiBold' }]}>{pro.rating}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Popular Services */}
        <View style={styles.sectionHeader}>
          <Text style={Typography.h3}>Serviços Populares</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Services')}>
            <Text style={[Typography.bodySmall, { color: Colors.lilac }]}>Ver todos</Text>
          </TouchableOpacity>
        </View>
        {loading ? (
          [1, 2].map(i => <SkeletonCard key={i} />)
        ) : (
          mockServices.slice(0, 3).map(svc => (
            <TouchableOpacity
              key={svc.id}
              style={styles.serviceRow}
              onPress={() => navigation.navigate('ServiceDetail', { service: svc })}
            >
              <View style={styles.svcIcon}>
                <MaterialIcons name={svc.icon as any} size={22} color={Colors.lilac} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={Typography.h4}>{svc.name}</Text>
                <Text style={Typography.caption}>{svc.duration}</Text>
              </View>
              <Text style={styles.svcPrice}>R$ {svc.price}</Text>
            </TouchableOpacity>
          ))
        )}
        <View style={{ height: 20 }} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  headerGrad: { padding: Spacing.lg, paddingBottom: Spacing.lg },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Spacing.md },
  notifBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center', ...Shadow.card },
  notifDot: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.lilac },
  content: { padding: Spacing.lg },
  catChip: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8,
    borderRadius: Radius.full, borderWidth: 1.5, borderColor: Colors.lilac,
    marginRight: 10, backgroundColor: Colors.white,
  },
  catChipActive: { backgroundColor: Colors.lilac, borderColor: Colors.lilac },
  catText: { fontSize: 13, fontFamily: 'Poppins_500Medium', color: Colors.lilac, marginLeft: 6 },
  banner: { borderRadius: Radius.lg, padding: Spacing.lg, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  bannerBtn: { marginTop: 10, backgroundColor: Colors.white, paddingHorizontal: 14, paddingVertical: 6, borderRadius: Radius.full, alignSelf: 'flex-start' },
  bannerEmoji: { fontSize: 56 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  upcomingCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white,
    borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.card,
  },
  upcomingAvatar: { width: 48, height: 48, borderRadius: 24, marginRight: Spacing.md },
  upcomingPrice: { fontSize: 15, fontFamily: 'Poppins_700Bold', color: Colors.lilac },
  proCard: {
    width: 120, backgroundColor: Colors.white, borderRadius: Radius.md, padding: Spacing.md,
    alignItems: 'center', marginRight: 12, ...Shadow.card,
  },
  proAvatar: { width: 64, height: 64, borderRadius: 32 },
  serviceRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white,
    borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.card,
  },
  svcIcon: { width: 44, height: 44, borderRadius: Radius.sm, backgroundColor: '#F3EEF8', alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
  svcPrice: { fontSize: 15, fontFamily: 'Poppins_700Bold', color: Colors.text },
});
