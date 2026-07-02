import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme';
import { SearchInput } from '../components/Input';
import { ServiceCard, ProfessionalCard } from '../components/Cards';
import { mockServices, mockProfessionals } from '../data/mockData';

const tabs = ['Serviços', 'Profissionais'];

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

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={Typography.h2}>Buscar</Text>
        <View style={{ marginTop: Spacing.md }}>
          <SearchInput value={search} onChangeText={setSearch} />
        </View>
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
      </View>

      {tab === 'Serviços' ? (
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
  list: { padding: Spacing.lg, paddingTop: 0 },
});
