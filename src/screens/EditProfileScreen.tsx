import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { Header } from '../components/Header';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Toast } from '../components/Feedback';

export default function EditProfileScreen({ navigation }: any) {
  const [form, setForm] = useState({ name: 'Maria Silva', email: 'maria@email.com', phone: '+55 (11) 99999-9999' });
  const [showToast, setShowToast] = useState(false);
  const set = (k: string) => (v: string) => setForm(f => ({ ...f, [k]: v }));

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <Header title="Editar Perfil" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrap}>
            <Image source={{ uri: 'https://i.pravatar.cc/150?img=47' }} style={styles.avatar} />
            <TouchableOpacity style={styles.editBtn}>
              <MaterialIcons name="camera-alt" size={16} color={Colors.white} />
            </TouchableOpacity>
          </View>
          <Text style={[Typography.bodySmall, { color: Colors.lilac, marginTop: 8 }]}>Alterar foto</Text>
        </View>

        <Input placeholder="Nome completo" value={form.name} onChangeText={set('name')} icon="person" autoCapitalize="words" />
        <Input placeholder="E-mail" value={form.email} onChangeText={set('email')} icon="email" keyboardType="email-address" />
        <Input placeholder="Telefone" value={form.phone} onChangeText={set('phone')} icon="phone" keyboardType="phone-pad" />

        <Button title="Salvar Alterações" onPress={() => { setShowToast(true); }} />
      </ScrollView>
      <Toast message="Perfil atualizado com sucesso!" visible={showToast} onHide={() => { setShowToast(false); navigation.goBack(); }} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.lg },
  avatarSection: { alignItems: 'center', marginBottom: Spacing.xl },
  avatarWrap: { position: 'relative' },
  avatar: { width: 90, height: 90, borderRadius: 45 },
  editBtn: { position: 'absolute', bottom: 0, right: 0, width: 30, height: 30, borderRadius: 15, backgroundColor: Colors.lilac, alignItems: 'center', justifyContent: 'center' },
});
