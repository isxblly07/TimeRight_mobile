import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../theme';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { timeSlots } from '../data/mockData';

export default function ChooseTimeScreen({ navigation, route }: any) {
  const { service, professional, date } = route.params || {};
  const [selected, setSelected] = useState('');

  const unavailable = ['09:30', '11:00', '14:30'];

  return (
    <View style={styles.container}>
      <Header title="Escolha o Horário" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <Text style={[Typography.body, { color: Colors.textSecondary, marginBottom: Spacing.lg }]}>
          Selecione o horário disponível para {date}
        </Text>
        <FlatList
          data={timeSlots}
          numColumns={3}
          keyExtractor={i => i}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => {
            const isUnavailable = unavailable.includes(item);
            const isSelected = selected === item;
            return (
              <TouchableOpacity
                style={[
                  styles.slot,
                  isSelected && styles.slotSelected,
                  isUnavailable && styles.slotUnavailable,
                ]}
                onPress={() => !isUnavailable && setSelected(item)}
                disabled={isUnavailable}
              >
                <Text style={[
                  styles.slotText,
                  isSelected && styles.slotTextSelected,
                  isUnavailable && styles.slotTextUnavailable,
                ]}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.lilac }]} />
            <Text style={Typography.caption}>Selecionado</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.gray }]} />
            <Text style={Typography.caption}>Indisponível</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#F3EEF8', borderWidth: 1, borderColor: Colors.border }]} />
            <Text style={Typography.caption}>Disponível</Text>
          </View>
        </View>
      </View>
      <View style={styles.footer}>
        <Button
          title="Continuar"
          onPress={() => navigation.navigate('Confirmation', { service, professional, date, time: selected })}
          disabled={!selected}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { flex: 1, padding: Spacing.lg },
  row: { justifyContent: 'flex-start', gap: 10, marginBottom: 10 },
  slot: {
    flex: 1, maxWidth: '30%', paddingVertical: 14, borderRadius: Radius.md,
    backgroundColor: '#F3EEF8', borderWidth: 1.5, borderColor: Colors.border,
    alignItems: 'center',
  },
  slotSelected: { backgroundColor: Colors.lilac, borderColor: Colors.lilac },
  slotUnavailable: { backgroundColor: Colors.gray + '30', borderColor: Colors.gray },
  slotText: { fontSize: 14, fontFamily: 'Poppins_500Medium', color: Colors.text },
  slotTextSelected: { color: Colors.white, fontFamily: 'Poppins_600SemiBold' },
  slotTextUnavailable: { color: Colors.textLight },
  legend: { flexDirection: 'row', gap: 16, marginTop: Spacing.md },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  footer: { padding: Spacing.lg, borderTopWidth: 1, borderTopColor: Colors.border },
});
