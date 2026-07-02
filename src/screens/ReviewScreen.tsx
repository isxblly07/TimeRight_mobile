import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { Header } from '../components/Header';
import { Button } from '../components/Button';
import { Toast } from '../components/Feedback';

export default function ReviewScreen({ navigation, route }: any) {
  const { appointment } = route.params || {};
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [showToast, setShowToast] = useState(false);

  const submit = () => {
    setShowToast(true);
    setTimeout(() => navigation.goBack(), 2500);
  };

  return (
    <View style={styles.container}>
      <Header title="Avaliar Atendimento" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <View style={styles.proCard}>
          <Image source={{ uri: appointment?.professionalAvatar || 'https://i.pravatar.cc/150?img=47' }} style={styles.avatar} />
          <View>
            <Text style={Typography.h3}>{appointment?.service || 'Corte Feminino'}</Text>
            <Text style={[Typography.body, { color: Colors.textSecondary }]}>{appointment?.professional || 'Ana Beatriz'}</Text>
          </View>
        </View>

        <Text style={[Typography.h4, { textAlign: 'center', marginBottom: Spacing.md }]}>
          Como foi sua experiência?
        </Text>

        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map(i => (
            <TouchableOpacity key={i} onPress={() => setRating(i)}>
              <MaterialIcons
                name={i <= rating ? 'star' : 'star-border'}
                size={44}
                color={i <= rating ? '#FFD700' : Colors.gray}
              />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[Typography.caption, { textAlign: 'center', marginBottom: Spacing.lg, color: Colors.textSecondary }]}>
          {['', 'Péssimo', 'Ruim', 'Regular', 'Bom', 'Excelente'][rating] || 'Toque nas estrelas para avaliar'}
        </Text>

        <View style={styles.commentBox}>
          <TextInput
            style={styles.commentInput}
            placeholder="Deixe um comentário (opcional)..."
            placeholderTextColor={Colors.textLight}
            value={comment}
            onChangeText={setComment}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <Button title="Enviar Avaliação" onPress={submit} disabled={rating === 0} />
      </View>
      <Toast message="Avaliação enviada! Obrigado 🌟" visible={showToast} onHide={() => setShowToast(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg },
  proCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.xl, ...Shadow.card },
  avatar: { width: 52, height: 52, borderRadius: 26, marginRight: Spacing.md },
  starsRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: Spacing.sm },
  commentBox: { backgroundColor: Colors.white, borderRadius: Radius.md, borderWidth: 1.5, borderColor: Colors.border, marginBottom: Spacing.lg },
  commentInput: { padding: Spacing.md, fontSize: 14, fontFamily: 'Poppins_400Regular', color: Colors.text, minHeight: 100 },
});
