
import React from 'react';
import { Pressable, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import CreateScreen from '../screens/CreateScreen';
import EditScreen from '../screens/EditScreen';
import SettingsScreen from '../screens/SettingsScreen';

import type { HomeStackParamList } from './types';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function RootNavigator() {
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
          title: 'PanaderÃ­a',
          headerRight: () => (
            <Pressable
              accessibilityLabel="Abrir configuraciÃ³n"
              accessibilityRole="button"
              onPress={() => navigation.navigate('Settings')}
            >
              <Text
                style={{
                  color: colors.surface,
                  fontWeight: 'bold',
                  fontSize: 24,
                }}
              >
                âš™
              </Text>
            </Pressable>
          ),
        })}
      />

      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{
          title: 'Detalle del producto',
        }}
      />

      <Stack.Screen
        name="Create"
        component={CreateScreen}
        options={{
          title: 'Nuevo producto',
        }}
      />

      <Stack.Screen
        name="Edit"
        component={EditScreen}
        options={{
          title: 'Editar producto',
        }}
      />

      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'ConfiguraciÃ³n',
        }}
      />
    </Stack.Navigator>
  );
}

