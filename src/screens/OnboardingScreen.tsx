import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius } from '../theme';
import { Button } from '../components/Button';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: '1', icon: 'event-available', color: '#CDB4DB',
    title: 'Agende Facilmente', subtitle: 'Marque seu horário em segundos, sem ligações ou espera.',
  },
  {
    id: '2', icon: 'person-search', color: '#A7C7E7',
    title: 'Escolha seu Profissional', subtitle: 'Encontre os melhores profissionais perto de você com avaliações reais.',
  },
  {
    id: '3', icon: 'schedule', color: '#A8E6CF',
    title: 'Controle seus Horários', subtitle: 'Acompanhe, cancele ou reagende seus atendimentos com facilidade.',
  },
];

export default function OnboardingScreen({ navigation }: any) {
  const [current, setCurrent] = useState(0);
  const flatRef = useRef<FlatList>(null);

  const next = () => {
    if (current < slides.length - 1) {
      flatRef.current?.scrollToIndex({ index: current + 1 });
      setCurrent(current + 1);
    } else {
      navigation.replace('Login');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skip} onPress={() => navigation.replace('Login')}>
        <Text style={[Typography.body, { color: Colors.textSecondary }]}>Pular</Text>
      </TouchableOpacity>

      <FlatList
        ref={flatRef}
        data={slides}
        horizontal pagingEnabled showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={e => setCurrent(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <LinearGradient colors={[item.color + '30', item.color + '10']} style={styles.iconCircle}>
              <MaterialIcons name={item.icon as any} size={72} color={item.color} />
            </LinearGradient>
            <Text style={[Typography.h1, { textAlign: 'center', marginTop: Spacing.xl }]}>{item.title}</Text>
            <Text style={[Typography.body, { textAlign: 'center', color: Colors.textSecondary, marginTop: 12, lineHeight: 22 }]}>
              {item.subtitle}
            </Text>
          </View>
        )}
        keyExtractor={i => i.id}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View key={i} style={[styles.dot, i === current && styles.dotActive]} />
          ))}
        </View>
        <Button title={current === slides.length - 1 ? 'Começar' : 'Próximo'} onPress={next} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  skip: { position: 'absolute', top: 56, right: 24, zIndex: 10 },
  slide: { width, flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  iconCircle: { width: 180, height: 180, borderRadius: 90, alignItems: 'center', justifyContent: 'center' },
  footer: { paddingHorizontal: Spacing.lg, paddingBottom: 48 },
  dots: { flexDirection: 'row', justifyContent: 'center', marginBottom: Spacing.lg },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.gray, marginHorizontal: 4 },
  dotActive: { backgroundColor: Colors.lilac, width: 24 },
});
