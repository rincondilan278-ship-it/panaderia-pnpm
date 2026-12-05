import React from 'react';
import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import CreateScreen from '../screens/CreateScreen';
import EditScreen from '../screens/EditScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ProfileScreen from '../screens/ProfileScreen';

import type { HomeStackParamList } from './types';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.surface,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          title: 'Panader\u00eda',
          headerRight: () => (
            <View style={{ flexDirection: 'row', gap: 18 }}>
              <Pressable
                accessibilityLabel="Abrir configuracion"
                onPress={() => navigation.navigate('Settings')}
              >
                <Ionicons
                  name="settings-outline"
                  size={25}
                  color={colors.surface}
                />
              </Pressable>

              <Pressable
                accessibilityLabel="Abrir perfil"
                onPress={() => navigation.navigate('Profile')}
              >
                <Ionicons
                  name="person-circle-outline"
                  size={28}
                  color={colors.surface}
                />
              </Pressable>
            </View>
          ),
        })}
      />

      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{ title: 'Detalle del producto' }}
      />

      <Stack.Screen
        name="Create"
        component={CreateScreen}
        options={{ title: 'Nuevo producto' }}
      />

      <Stack.Screen
        name="Edit"
        component={EditScreen}
        options={{ title: 'Editar producto' }}
      />

      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Configuraci\u00f3n' }}
      />

      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Mi perfil' }}
      />
    </Stack.Navigator>
  );
}
