export const Colors = {
  lilac: '#CDB4DB',
  blue: '#A7C7E7',
  mint: '#A8E6CF',
  cream: '#F5F1E8',
  gray: '#D9D9D9',
  white: '#FFFFFF',
  background: '#FAFAFA',
  text: '#1A1A2E',
  textSecondary: '#6B7280',
  textLight: '#9CA3AF',
  border: '#F0EBF8',
  cardBg: '#FFFFFF',
  success: '#A8E6CF',
  error: '#FFB3B3',
  warning: '#FFD9A0',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  sm: 8,
  md: 16,
  lg: 24,
  full: 999,
};

export const Shadow = {
  soft: {
    shadowColor: '#CDB4DB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
};

export const Typography = {
  h1: { fontSize: 28, fontFamily: 'Poppins_700Bold', color: Colors.text },
  h2: { fontSize: 22, fontFamily: 'Poppins_600SemiBold', color: Colors.text },
  h3: { fontSize: 18, fontFamily: 'Poppins_600SemiBold', color: Colors.text },
  h4: { fontSize: 16, fontFamily: 'Poppins_500Medium', color: Colors.text },
  body: { fontSize: 14, fontFamily: 'Poppins_400Regular', color: Colors.text },
  bodySmall: { fontSize: 12, fontFamily: 'Poppins_400Regular', color: Colors.textSecondary },
  caption: { fontSize: 11, fontFamily: 'Poppins_400Regular', color: Colors.textLight },
  button: { fontSize: 15, fontFamily: 'Poppins_600SemiBold', color: Colors.white },
};
