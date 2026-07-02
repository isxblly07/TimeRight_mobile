import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Colors, Spacing, Typography } from '../theme';
import { Header } from '../components/Header';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Toast } from '../components/Feedback';

export default function ForgotPasswordScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [showToast, setShowToast] = useState(false);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        <Header title="Recuperar Senha" onBack={() => navigation.goBack()} />
        <View style={styles.content}>
          <Text style={[Typography.h2, { marginBottom: 8 }]}>Esqueceu sua senha?</Text>
          <Text style={[Typography.body, { color: Colors.textSecondary, marginBottom: Spacing.xl, lineHeight: 22 }]}>
            Digite seu e-mail e enviaremos um link para redefinir sua senha.
          </Text>
          <Input placeholder="E-mail" value={email} onChangeText={setEmail} icon="email" keyboardType="email-address" />
          <Button title="Enviar Link" onPress={() => setShowToast(true)} disabled={!email} />
        </View>
        <Toast message="Link enviado para seu e-mail!" visible={showToast} onHide={() => { setShowToast(false); navigation.goBack(); }} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg },
});
