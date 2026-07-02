import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Colors, Spacing, Typography } from '../theme';
import { Header } from '../components/Header';
import { SearchInput } from '../components/Input';
import { ProfessionalCard } from '../components/Cards';
import { mockProfessionals } from '../data/mockData';

export default function ProfessionalsScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const filtered = mockProfessionals.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.specialty.toLowerCase().includes(search.toLowerCase())
  );

  const toggleFav = (id: string) =>
    setFavorites(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);

  return (
    <View style={styles.container}>
      <Header title="Profissionais" onBack={() => navigation.goBack()} />
      <View style={styles.searchWrap}>
        <SearchInput value={search} onChangeText={setSearch} placeholder="Buscar profissionais..." />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ProfessionalCard
            professional={item}
            onPress={() => navigation.navigate('ProfessionalDetail', { professional: item })}
            onFavorite={() => toggleFav(item.id)}
            isFavorite={favorites.includes(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  searchWrap: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.sm },
  list: { padding: Spacing.lg, paddingTop: 0 },
});
