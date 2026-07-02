import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { Header } from '../components/Header';
import { Button } from '../components/Button';

const paymentMethods = [
  { id: '1', type: 'pix', label: 'PIX', icon: 'pix', color: '#32BCAD', detail: 'Pagamento instantâneo' },
  { id: '2', type: 'card', label: 'Cartão •••• 4242', icon: 'credit-card', color: Colors.blue, detail: 'Visa • Vence 12/27' },
  { id: '3', type: 'cash', label: 'Dinheiro', icon: 'payments', color: Colors.mint, detail: 'Pague no local' },
];

export default function PaymentScreen({ navigation }: any) {
  const [selected, setSelected] = useState('1');

  return (
    <View style={styles.container}>
      <Header title="Formas de Pagamento" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        {paymentMethods.map(pm => (
          <TouchableOpacity
            key={pm.id}
            style={[styles.card, selected === pm.id && styles.cardSelected]}
            onPress={() => setSelected(pm.id)}
          >
            <View style={[styles.iconWrap, { backgroundColor: pm.color + '20' }]}>
              <MaterialIcons name={pm.icon as any} size={24} color={pm.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={Typography.h4}>{pm.label}</Text>
              <Text style={Typography.caption}>{pm.detail}</Text>
            </View>
            <View style={[styles.radio, selected === pm.id && styles.radioSelected]}>
              {selected === pm.id && <View style={styles.radioDot} />}
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.addCard}>
          <MaterialIcons name="add-circle-outline" size={22} color={Colors.lilac} />
          <Text style={[Typography.body, { color: Colors.lilac, marginLeft: 10, fontFamily: 'Poppins_500Medium' }]}>
            Adicionar novo cartão
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm, borderWidth: 1.5, borderColor: Colors.border, ...Shadow.card },
  cardSelected: { borderColor: Colors.lilac },
  iconWrap: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: Colors.gray, alignItems: 'center', justifyContent: 'center' },
  radioSelected: { borderColor: Colors.lilac },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.lilac },
  addCard: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, borderRadius: Radius.md, borderWidth: 1.5, borderColor: Colors.lilac, borderStyle: 'dashed', justifyContent: 'center', marginTop: Spacing.sm },
});
