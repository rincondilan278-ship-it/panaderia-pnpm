import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import CreateScreen from '../screens/CreateScreen';
import EditScreen from '../screens/EditScreen';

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
        options={{
          title: 'Panadería',
        }}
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

    </Stack.Navigator>
  );
}