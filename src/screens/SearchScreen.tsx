import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { SearchInput } from '../components/Input';
import { ServiceCard, ProfessionalCard } from '../components/Cards';
import { EmptyState } from '../components/Feedback';
import { mockServices, mockProfessionals, categories } from '../data/mockData';

const tabs = ['Serviços', 'Profissionais'];

const recentSearches = ['Corte feminino', 'Barba', 'Coloração', 'Manicure'];

export default function SearchScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('Serviços');

  const filteredServices = mockServices.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  );
  const filteredPros = mockProfessionals.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.specialty.toLowerCase().includes(search.toLowerCase())
  );

  const hasResults = tab === 'Serviços' ? filteredServices.length > 0 : filteredPros.length > 0;

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#F3EEF8', '#FAFAFA']} style={styles.header}>
        <Text style={[Typography.h2, { marginBottom: Spacing.md }]}>Buscar</Text>
        <SearchInput value={search} onChangeText={setSearch} />
        <View style={styles.tabs}>
          {tabs.map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, tab === t && styles.tabActive]}
              onPress={() => setTab(t)}
            >
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      {!search ? (
        <ScrollView contentContainerStyle={styles.list}>
          <Text style={styles.sectionLabel}>Categorias</Text>
          <View style={styles.catGrid}>
            {categories.map(cat => (
              <TouchableOpacity
                key={cat.id}
                style={styles.catCard}
                onPress={() => setSearch(cat.name)}
              >
                <View style={styles.catIcon}>
                  <MaterialIcons name={cat.icon as any} size={24} color={Colors.lilac} />
                </View>
                <Text style={styles.catName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.sectionLabel, { marginTop: Spacing.lg }]}>Buscas Recentes</Text>
          {recentSearches.map((r, i) => (
            <TouchableOpacity key={i} style={styles.recentRow} onPress={() => setSearch(r)}>
              <MaterialIcons name="history" size={18} color={Colors.textLight} />
              <Text style={[Typography.body, { flex: 1, marginLeft: 12 }]}>{r}</Text>
              <MaterialIcons name="north-west" size={16} color={Colors.textLight} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : !hasResults ? (
        <EmptyState
          icon="search-off"
          title="Nenhum resultado"
          subtitle={`Não encontramos "${search}". Tente outro termo.`}
          actionLabel="Limpar busca"
          onAction={() => setSearch('')}
        />
      ) : tab === 'Serviços' ? (
        <FlatList
          data={filteredServices}
          keyExtractor={i => i.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <ServiceCard
              service={item}
              onPress={() => navigation.navigate('ServiceDetail', { service: item })}
              onBook={() => navigation.navigate('ChooseDate', { service: item })}
            />
          )}
        />
      ) : (
        <FlatList
          data={filteredPros}
          keyExtractor={i => i.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <ProfessionalCard
              professional={item}
              onPress={() => navigation.navigate('ProfessionalDetail', { professional: item })}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: Spacing.lg, paddingTop: 56 },
  tabs: { flexDirection: 'row', gap: 8, marginTop: Spacing.md },
  tab: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: Radius.full, backgroundColor: Colors.white, borderWidth: 1.5, borderColor: Colors.border },
  tabActive: { backgroundColor: Colors.lilac, borderColor: Colors.lilac },
  tabText: { fontSize: 13, fontFamily: 'Poppins_500Medium', color: Colors.textSecondary },
  tabTextActive: { color: Colors.white, fontFamily: 'Poppins_600SemiBold' },
  list: { padding: Spacing.lg, paddingTop: Spacing.md },
  sectionLabel: { fontSize: 12, fontFamily: 'Poppins_600SemiBold', color: Colors.textSecondary, textTransform: 'uppercase', letterSpacing: 1, marginBottom: Spacing.md },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  catCard: {
    width: '47%', backgroundColor: Colors.white, borderRadius: Radius.md,
    padding: Spacing.md, alignItems: 'center', ...Shadow.card,
  },
  catIcon: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#F3EEF8', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  catName: { fontSize: 13, fontFamily: 'Poppins_500Medium', color: Colors.text },
  recentRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
});
