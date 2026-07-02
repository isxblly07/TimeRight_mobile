import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Platform, StatusBar } from 'react-native';
import { Colors, Spacing, Typography } from '../theme';
import { ProfessionalCard } from '../components/Cards';
import { EmptyState } from '../components/Feedback';
import { mockProfessionals } from '../data/mockData';

const TOP_PAD = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 12 : 56;

export default function FavoritesScreen({ navigation }: any) {
  const [favorites, setFavorites] = useState(['1', '4']);
  const favPros = mockProfessionals.filter(p => favorites.includes(p.id));

  const toggleFav = (id: string) =>
    setFavorites(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={Typography.h2}>Favoritos</Text>
        <Text style={[Typography.body, { color: Colors.textSecondary }]}>{favPros.length} profissionais</Text>
      </View>
      {favPros.length === 0 ? (
        <EmptyState
          icon="favorite-border"
          title="Nenhum favorito"
          subtitle="Adicione profissionais aos favoritos para encontrá-los facilmente."
          actionLabel="Explorar profissionais"
          onAction={() => navigation.navigate('Professionals')}
        />
      ) : (
        <FlatList
          data={favPros}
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
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: Spacing.lg, paddingTop: TOP_PAD },
  list: { padding: Spacing.lg, paddingTop: 0 },
});
