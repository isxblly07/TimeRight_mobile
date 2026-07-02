import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius } from '../theme';
import { Button } from '../components/Button';

export default function BookingSuccessScreen({ navigation }: any) {
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <LinearGradient colors={['#F3EEF8', '#FAFAFA', '#EDF7F2']} style={styles.container}>
      <Animated.View style={[styles.content, { opacity, transform: [{ scale }] }]}>
        <View style={styles.iconCircle}>
          <LinearGradient colors={['#A8E6CF', '#7DD3B0']} style={styles.iconGrad}>
            <MaterialIcons name="check" size={52} color={Colors.white} />
          </LinearGradient>
        </View>

        <Text style={[Typography.h1, { textAlign: 'center', marginTop: Spacing.xl }]}>
          Agendado! 🎉
        </Text>
        <Text style={[Typography.body, { textAlign: 'center', color: Colors.textSecondary, marginTop: 12, lineHeight: 24 }]}>
          Seu horário foi reservado com sucesso.{'\n'}Você receberá uma confirmação em breve.
        </Text>

        <View style={styles.infoRow}>
          {[
            { icon: 'calendar-today', text: 'Lembrete enviado' },
            { icon: 'notifications', text: 'Notificação ativa' },
          ].map((item, i) => (
            <View key={i} style={styles.infoChip}>
              <MaterialIcons name={item.icon as any} size={16} color={Colors.lilac} />
              <Text style={[Typography.caption, { marginLeft: 6, color: Colors.textSecondary }]}>{item.text}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <Button title="Ver Meus Agendamentos" onPress={() => navigation.navigate('Appointments')} />
        <View style={{ height: 12 }} />
        <Button title="Voltar para Home" onPress={() => navigation.navigate('Home')} variant="outline" />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { alignItems: 'center', paddingHorizontal: Spacing.xl },
  iconCircle: { width: 120, height: 120, borderRadius: 60, overflow: 'hidden' },
  iconGrad: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  infoRow: { flexDirection: 'row', gap: 12, marginTop: Spacing.xl },
  infoChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radius.full },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.lg },
});
