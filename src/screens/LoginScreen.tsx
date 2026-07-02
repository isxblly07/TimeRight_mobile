import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius } from '../theme';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#F3EEF8', '#FAFAFA']} style={styles.topGradient} />

        <View style={styles.logoRow}>
          <LinearGradient colors={['#D4BBEA', '#CDB4DB']} style={styles.logoCircle}>
            <Text style={styles.logoIcon}>✂</Text>
          </LinearGradient>
          <Text style={styles.logoText}>TimeRight</Text>
        </View>

        <Text style={[Typography.h2, { marginBottom: 4 }]}>Bem-vindo de volta</Text>
        <Text style={[Typography.body, { color: Colors.textSecondary, marginBottom: Spacing.xl }]}>
          Entre na sua conta para continuar
        </Text>

        <Input placeholder="E-mail" value={email} onChangeText={setEmail} icon="email" keyboardType="email-address" />
        <Input
          placeholder="Senha" value={password} onChangeText={setPassword}
          icon="lock" secureTextEntry={!showPass}
          rightIcon={showPass ? 'visibility-off' : 'visibility'}
          onRightIconPress={() => setShowPass(!showPass)}
        />

        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')} style={styles.forgotBtn}>
          <Text style={[Typography.body, { color: Colors.lilac }]}>Esqueci minha senha</Text>
        </TouchableOpacity>

        <Button title="Entrar" onPress={() => navigation.replace('Main')} />

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={[Typography.caption, { marginHorizontal: 12 }]}>ou continue com</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialIcon}>G</Text>
            <Text style={[Typography.body, { fontFamily: 'Poppins_500Medium' }]}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <MaterialIcons name="apple" size={20} color={Colors.text} />
            <Text style={[Typography.body, { fontFamily: 'Poppins_500Medium', marginLeft: 6 }]}>Apple</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.signupRow}>
          <Text style={Typography.body}>Não tem conta? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={[Typography.body, { color: Colors.lilac, fontFamily: 'Poppins_600SemiBold' }]}>Criar conta</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingTop: 60 },
  topGradient: { position: 'absolute', top: 0, left: 0, right: 0, height: 200 },
  logoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.xl },
  logoCircle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  logoIcon: { fontSize: 20, color: '#fff' },
  logoText: { fontSize: 22, fontFamily: 'Poppins_700Bold', color: Colors.text },
  forgotBtn: { alignSelf: 'flex-end', marginBottom: Spacing.lg, marginTop: -8 },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: Spacing.lg },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  socialRow: { flexDirection: 'row', gap: 12, marginBottom: Spacing.xl },
  socialBtn: {
    flex: 1, height: 52, borderRadius: Radius.md, borderWidth: 1.5, borderColor: Colors.border,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.white,
  },
  socialIcon: { fontSize: 16, fontFamily: 'Poppins_700Bold', color: '#4285F4', marginRight: 6 },
  signupRow: { flexDirection: 'row', justifyContent: 'center', marginTop: Spacing.sm },
});
