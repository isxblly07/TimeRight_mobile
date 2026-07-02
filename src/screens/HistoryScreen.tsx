import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Colors, Spacing, Typography } from '../theme';
import { Header } from '../components/Header';
import { AppointmentCard } from '../components/Cards';
import { mockAppointments } from '../data/mockData';

export default function HistoryScreen({ navigation }: any) {
  const history = mockAppointments.filter(a => a.status === 'completed');

  return (
    <View style={styles.container}>
      <Header title="Histórico" onBack={() => navigation.goBack()} />
      <FlatList
        data={history}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Text style={[Typography.body, { color: Colors.textSecondary, marginBottom: Spacing.md }]}>
            {history.length} atendimento{history.length !== 1 ? 's' : ''} realizado{history.length !== 1 ? 's' : ''}
          </Text>
        }
        renderItem={({ item }) => (
          <AppointmentCard
            appointment={item}
            onPress={() => navigation.navigate('AppointmentDetail', { appointment: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  list: { padding: Spacing.lg },
});
