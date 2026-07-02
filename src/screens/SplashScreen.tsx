import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography } from '../theme';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ navigation }: any) {
  const scale = useRef(new Animated.Value(0.7)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const dotOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
      ]),
      Animated.timing(dotOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.delay(1200),
    ]).start(() => navigation.replace('Onboarding'));
  }, []);

  return (
    <LinearGradient colors={['#FAFAFA', '#F3EEF8', '#EDE4F5']} style={styles.container}>
      <Animated.View style={[styles.logoWrap, { transform: [{ scale }], opacity }]}>
        <LinearGradient colors={['#D4BBEA', '#CDB4DB']} style={styles.logoCircle}>
          <Text style={styles.logoIcon}>✂</Text>
        </LinearGradient>
        <Text style={styles.logoText}>TimeRight</Text>
        <Text style={styles.tagline}>Seu tempo, sua beleza</Text>
      </Animated.View>
      <Animated.View style={[styles.dotsRow, { opacity: dotOpacity }]}>
        {[0, 1, 2].map(i => (
          <View key={i} style={[styles.dot, i === 1 && styles.dotActive]} />
        ))}
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logoWrap: { alignItems: 'center' },
  logoCircle: {
    width: 100, height: 100, borderRadius: 50,
    alignItems: 'center', justifyContent: 'center', marginBottom: 20,
    shadowColor: '#CDB4DB', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3, shadowRadius: 20, elevation: 10,
  },
  logoIcon: { fontSize: 44, color: '#fff' },
  logoText: { fontSize: 36, fontFamily: 'Poppins_700Bold', color: Colors.text, letterSpacing: -0.5 },
  tagline: { fontSize: 14, fontFamily: 'Poppins_400Regular', color: Colors.textSecondary, marginTop: 4 },
  dotsRow: { flexDirection: 'row', position: 'absolute', bottom: 60 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.gray, marginHorizontal: 4 },
  dotActive: { backgroundColor: Colors.lilac, width: 24 },
});
