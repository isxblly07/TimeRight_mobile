import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius } from '../theme';
import { Button } from '../components/Button';

export default function ErrorScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <MaterialIcons name="wifi-off" size={56} color="#FFB3B3" />
      </View>
      <Text style={[Typography.h2, { textAlign: 'center', marginTop: Spacing.lg }]}>
        Algo deu errado
      </Text>
      <Text style={[Typography.body, { textAlign: 'center', color: Colors.textSecondary, marginTop: 8, lineHeight: 22 }]}>
        Não conseguimos carregar as informações.{'\n'}Verifique sua conexão e tente novamente.
      </Text>
      <View style={styles.btnWrap}>
        <Button title="Tentar Novamente" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  iconWrap: { width: 110, height: 110, borderRadius: 55, backgroundColor: '#FFF0F0', alignItems: 'center', justifyContent: 'center' },
  btnWrap: { width: '100%', marginTop: Spacing.xl },
});
