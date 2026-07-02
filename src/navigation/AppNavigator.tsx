import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Shadow } from '../theme';

import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import AppointmentsScreen from '../screens/AppointmentsScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';

import ServicesScreen from '../screens/ServicesScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import ProfessionalsScreen from '../screens/ProfessionalsScreen';
import ProfessionalDetailScreen from '../screens/ProfessionalDetailScreen';
import ChooseDateScreen from '../screens/ChooseDateScreen';
import ChooseTimeScreen from '../screens/ChooseTimeScreen';
import ConfirmationScreen from '../screens/ConfirmationScreen';
import BookingSuccessScreen from '../screens/BookingSuccessScreen';
import AppointmentDetailScreen from '../screens/AppointmentDetailScreen';
import ReviewScreen from '../screens/ReviewScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import PaymentScreen from '../screens/PaymentScreen';
import SettingsScreen from '../screens/SettingsScreen';
import SupportScreen from '../screens/SupportScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ErrorScreen from '../screens/ErrorScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const tabConfig: any = {
  Home: { icon: 'home', label: 'Home' },
  Search: { icon: 'search', label: 'Buscar' },
  Appointments: { icon: 'calendar-today', label: 'Agenda' },
  Favorites: { icon: 'favorite-border', label: 'Favoritos' },
  Profile: { icon: 'person-outline', label: 'Perfil' },
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: Colors.lilac,
        tabBarInactiveTintColor: Colors.textLight,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ color, focused }) => (
          <MaterialIcons
            name={focused && route.name === 'Favorites' ? 'favorite' : tabConfig[route.name]?.icon}
            size={24}
            color={color}
          />
        ),
        tabBarLabel: tabConfig[route.name]?.label,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Appointments" component={AppointmentsScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="Services" component={ServicesScreen} />
      <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
      <Stack.Screen name="Professionals" component={ProfessionalsScreen} />
      <Stack.Screen name="ProfessionalDetail" component={ProfessionalDetailScreen} />
      <Stack.Screen name="ChooseDate" component={ChooseDateScreen} />
      <Stack.Screen name="ChooseTime" component={ChooseTimeScreen} />
      <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
      <Stack.Screen name="BookingSuccess" component={BookingSuccessScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="AppointmentDetail" component={AppointmentDetailScreen} />
      <Stack.Screen name="Review" component={ReviewScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Support" component={SupportScreen} />
      <Stack.Screen name="History" component={HistoryScreen} />
      <Stack.Screen name="Error" component={ErrorScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.white,
    borderTopWidth: 0,
    height: 72,
    paddingBottom: 12,
    paddingTop: 8,
    ...Shadow.soft,
  },
  tabLabel: {
    fontSize: 11,
    fontFamily: 'Poppins_500Medium',
  },
});
