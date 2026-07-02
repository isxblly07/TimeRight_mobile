import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Colors, Spacing, Typography } from '../theme';
import { Header } from '../components/Header';
import { Button } from '../components/Button';

export default function ChooseDateScreen({ navigation, route }: any) {
  const { service, professional } = route.params || {};
  const [selected, setSelected] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const disabledDates: any = {};
  ['2025-08-03', '2025-08-10', '2025-08-17'].forEach(d => {
    disabledDates[d] = { disabled: true, disableTouchEvent: true, textColor: Colors.gray };
  });

  const markedDates: any = {
    ...disabledDates,
    ...(selected ? { [selected]: { selected: true, selectedColor: Colors.lilac } } : {}),
  };

  return (
    <View style={styles.container}>
      <Header title="Escolha a Data" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <Text style={[Typography.body, { color: Colors.textSecondary, marginBottom: Spacing.lg }]}>
          Selecione o dia do seu atendimento
        </Text>
        <Calendar
          onDayPress={(day: any) => setSelected(day.dateString)}
          markedDates={markedDates}
          minDate={today}
          theme={{
            backgroundColor: Colors.background,
            calendarBackground: Colors.white,
            textSectionTitleColor: Colors.textSecondary,
            selectedDayBackgroundColor: Colors.lilac,
            selectedDayTextColor: Colors.white,
            todayTextColor: Colors.lilac,
            dayTextColor: Colors.text,
            textDisabledColor: Colors.gray,
            dotColor: Colors.lilac,
            arrowColor: Colors.lilac,
            monthTextColor: Colors.text,
            textDayFontFamily: 'Poppins_400Regular',
            textMonthFontFamily: 'Poppins_600SemiBold',
            textDayHeaderFontFamily: 'Poppins_500Medium',
            textDayFontSize: 14,
            textMonthFontSize: 16,
            borderRadius: 16,
          }}
          style={styles.calendar}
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
        </View>
      </View>
      <View style={styles.footer}>
        <Button
          title="Continuar"
          onPress={() => navigation.navigate('ChooseTime', { service, professional, date: selected })}
          disabled={!selected}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { flex: 1, padding: Spacing.lg },
  calendar: { borderRadius: 16, overflow: 'hidden' },
  legend: { flexDirection: 'row', gap: 20, marginTop: Spacing.lg },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  footer: { padding: Spacing.lg, borderTopWidth: 1, borderTopColor: Colors.border },
});
