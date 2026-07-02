import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Colors, Spacing, Typography } from '../theme';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Header } from '../components/Header';

export default function RegisterScreen({ navigation }: any) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const set = (k: string) => (v: string) => setForm(f => ({ ...f, [k]: v }));

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Header title="Criar Conta" onBack={() => navigation.goBack()} />
        <View style={styles.content}>
          <Text style={[Typography.h2, { marginBottom: 4 }]}>Crie sua conta</Text>
          <Text style={[Typography.body, { color: Colors.textSecondary, marginBottom: Spacing.xl }]}>
            Preencha os dados para começar
          </Text>
          <Input placeholder="Nome completo" value={form.name} onChangeText={set('name')} icon="person" autoCapitalize="words" />
          <Input placeholder="E-mail" value={form.email} onChangeText={set('email')} icon="email" keyboardType="email-address" />
          <Input placeholder="Telefone" value={form.phone} onChangeText={set('phone')} icon="phone" keyboardType="phone-pad" />
          <Input placeholder="Senha" value={form.password} onChangeText={set('password')} icon="lock" secureTextEntry />
          <Input placeholder="Confirmar senha" value={form.confirm} onChangeText={set('confirm')} icon="lock" secureTextEntry />
          <Button title="Criar Conta" onPress={() => navigation.replace('Main')} />
          <Text style={[Typography.caption, { textAlign: 'center', marginTop: Spacing.md, color: Colors.textSecondary }]}>
            Ao criar uma conta, você concorda com nossos{' '}
            <Text style={{ color: Colors.lilac }}>Termos de Uso</Text> e{' '}
            <Text style={{ color: Colors.lilac }}>Política de Privacidade</Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg },
});
