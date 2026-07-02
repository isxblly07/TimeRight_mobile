import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Colors, Spacing, Typography } from '../theme';
import { Header } from '../components/Header';
import { SearchInput } from '../components/Input';
import { ServiceCard } from '../components/Cards';
import { mockServices } from '../data/mockData';

export default function ServicesScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const filtered = mockServices.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Header title="Serviços" onBack={() => navigation.goBack()} />
      <View style={styles.searchWrap}>
        <SearchInput value={search} onChangeText={setSearch} placeholder="Buscar serviços..." />
      </View>
      <FlatList
        data={filtered}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  searchWrap: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.sm },
  list: { padding: Spacing.lg, paddingTop: 0 },
});
