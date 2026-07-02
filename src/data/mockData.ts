export const mockProfessionals = [
  {
    id: '1',
    name: 'Ana Beatriz',
    specialty: 'Cabelo & Coloração',
    rating: 4.9,
    reviews: 312,
    avatar: 'https://i.pravatar.cc/150?img=47',
    bio: 'Especialista em coloração e cortes modernos com 8 anos de experiência.',
    services: ['Corte Feminino', 'Coloração', 'Hidratação', 'Escova'],
    available: true,
    price: 80,
  },
  {
    id: '2',
    name: 'Carlos Mendes',
    specialty: 'Barba & Cabelo',
    rating: 4.8,
    reviews: 245,
    avatar: 'https://i.pravatar.cc/150?img=12',
    bio: 'Barbeiro profissional especializado em cortes masculinos e barba.',
    services: ['Corte Masculino', 'Barba', 'Sobrancelha', 'Pigmentação'],
    available: true,
    price: 60,
  },
  {
    id: '3',
    name: 'Juliana Costa',
    specialty: 'Manicure & Estética',
    rating: 4.7,
    reviews: 189,
    avatar: 'https://i.pravatar.cc/150?img=32',
    bio: 'Especialista em nail art e cuidados com as unhas.',
    services: ['Manicure', 'Pedicure', 'Nail Art', 'Esmaltação em Gel'],
    available: false,
    price: 50,
  },
  {
    id: '4',
    name: 'Rafael Lima',
    specialty: 'Sobrancelha & Estética',
    rating: 4.9,
    reviews: 421,
    avatar: 'https://i.pravatar.cc/150?img=15',
    bio: 'Designer de sobrancelhas com técnica exclusiva de micropigmentação.',
    services: ['Design de Sobrancelha', 'Micropigmentação', 'Limpeza de Pele'],
    available: true,
    price: 90,
  },
];

export const mockServices = [
  { id: '1', name: 'Corte Feminino', category: 'Cabelo', duration: '60 min', price: 80, rating: 4.8, icon: 'content-cut', professionalId: '1' },
  { id: '2', name: 'Barba Completa', category: 'Barba', duration: '45 min', price: 55, rating: 4.9, icon: 'face', professionalId: '2' },
  { id: '3', name: 'Coloração', category: 'Coloração', duration: '120 min', price: 150, rating: 4.7, icon: 'palette', professionalId: '1' },
  { id: '4', name: 'Manicure', category: 'Manicure', duration: '50 min', price: 45, rating: 4.6, icon: 'spa', professionalId: '3' },
  { id: '5', name: 'Design Sobrancelha', category: 'Sobrancelha', duration: '30 min', price: 40, rating: 4.9, icon: 'auto-fix-high', professionalId: '4' },
  { id: '6', name: 'Hidratação', category: 'Cabelo', duration: '90 min', price: 100, rating: 4.8, icon: 'water-drop', professionalId: '1' },
  { id: '7', name: 'Corte Masculino', category: 'Cabelo', duration: '40 min', price: 50, rating: 4.7, icon: 'content-cut', professionalId: '2' },
  { id: '8', name: 'Limpeza de Pele', category: 'Estética', duration: '60 min', price: 120, rating: 4.8, icon: 'face-retouching-natural', professionalId: '4' },
];

export const mockAppointments = [
  {
    id: '1',
    service: 'Corte Feminino',
    professional: 'Ana Beatriz',
    professionalAvatar: 'https://i.pravatar.cc/150?img=47',
    date: '2025-08-15',
    time: '10:00',
    price: 80,
    status: 'upcoming',
    duration: '60 min',
  },
  {
    id: '2',
    service: 'Barba Completa',
    professional: 'Carlos Mendes',
    professionalAvatar: 'https://i.pravatar.cc/150?img=12',
    date: '2025-08-10',
    time: '14:30',
    price: 55,
    status: 'completed',
    duration: '45 min',
  },
  {
    id: '3',
    service: 'Coloração',
    professional: 'Ana Beatriz',
    professionalAvatar: 'https://i.pravatar.cc/150?img=47',
    date: '2025-07-28',
    time: '09:00',
    price: 150,
    status: 'cancelled',
    duration: '120 min',
  },
];

export const mockNotifications = [
  { id: '1', type: 'confirmation', title: 'Agendamento Confirmado', message: 'Seu corte com Ana Beatriz foi confirmado para amanhã às 10h.', time: '2 min atrás', read: false },
  { id: '2', type: 'reminder', title: 'Lembrete', message: 'Você tem um agendamento hoje às 14:30 com Carlos Mendes.', time: '1h atrás', read: false },
  { id: '3', type: 'promo', title: 'Promoção Especial 🎉', message: '20% de desconto em coloração essa semana! Aproveite.', time: '3h atrás', read: true },
  { id: '4', type: 'cancellation', title: 'Agendamento Cancelado', message: 'Seu agendamento de Manicure foi cancelado.', time: '1 dia atrás', read: true },
  { id: '5', type: 'reminder', title: 'Avalie seu atendimento', message: 'Como foi sua experiência com Carlos Mendes?', time: '2 dias atrás', read: true },
];

export const categories = [
  { id: '1', name: 'Cabelo', icon: 'content-cut' },
  { id: '2', name: 'Barba', icon: 'face' },
  { id: '3', name: 'Coloração', icon: 'palette' },
  { id: '4', name: 'Estética', icon: 'face-retouching-natural' },
  { id: '5', name: 'Manicure', icon: 'spa' },
  { id: '6', name: 'Sobrancelha', icon: 'auto-fix-high' },
];

export const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
];
