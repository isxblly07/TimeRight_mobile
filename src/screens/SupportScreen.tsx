import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius, Shadow } from '../theme';
import { Header } from '../components/Header';

const faqs = [
  { q: 'Como cancelar um agendamento?', a: 'Acesse Meus Agendamentos, selecione o agendamento e toque em "Cancelar". Cancelamentos com mais de 2h de antecedência são gratuitos.' },
  { q: 'Como reagendar?', a: 'No detalhe do agendamento, toque em "Reagendar" e escolha nova data e horário.' },
  { q: 'Quais formas de pagamento são aceitas?', a: 'Aceitamos PIX, cartão de crédito/débito e dinheiro no local.' },
  { q: 'Como avaliar um profissional?', a: 'Após o atendimento, acesse o agendamento concluído e toque em "Avaliar".' },
];

export default function SupportScreen({ navigation }: any) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const contacts = [
    { icon: 'chat', label: 'Chat Online', subtitle: 'Disponível 8h–20h', color: Colors.lilac },
    { icon: 'whatsapp', label: 'WhatsApp', subtitle: '+55 (11) 99999-0000', color: '#25D366' },
    { icon: 'phone', label: 'Telefone', subtitle: '0800 000 0000', color: Colors.blue },
  ];

  return (
    <View style={styles.container}>
      <Header title="Ajuda & Suporte" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Fale Conosco</Text>
        {contacts.map((c, i) => (
          <TouchableOpacity key={i} style={styles.contactCard}>
            <View style={[styles.iconWrap, { backgroundColor: c.color + '20' }]}>
              <MaterialIcons name={c.icon as any} size={22} color={c.color} />
            </View>
            <View>
              <Text style={Typography.h4}>{c.label}</Text>
              <Text style={Typography.caption}>{c.subtitle}</Text>
            </View>
            <MaterialIcons name="chevron-right" size={20} color={Colors.textLight} style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: Spacing.lg }]}>Perguntas Frequentes</Text>
        {faqs.map((faq, i) => (
          <TouchableOpacity
            key={i}
            style={styles.faqCard}
            onPress={() => setExpanded(expanded === faq.q ? null : faq.q)}
          >
            <View style={styles.faqHeader}>
              <Text style={[Typography.h4, { flex: 1 }]}>{faq.q}</Text>
              <MaterialIcons name={expanded === faq.q ? 'expand-less' : 'expand-more'} size={22} color={Colors.textLight} />
            </View>
            {expanded === faq.q && (
              <Text style={[Typography.body, { color: Colors.textSecondary, marginTop: 8, lineHeight: 22 }]}>{faq.a}</Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg },
  sectionTitle: { fontSize: 12, fontFamily: 'Poppins_600SemiBold', color: Colors.textSecondary, textTransform: 'uppercase', letterSpacing: 1, marginBottom: Spacing.md },
  contactCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.card },
  iconWrap: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.md },
  faqCard: { backgroundColor: Colors.white, borderRadius: Radius.md, padding: Spacing.md, marginBottom: Spacing.sm, ...Shadow.card },
  faqHeader: { flexDirection: 'row', alignItems: 'center' },
});
