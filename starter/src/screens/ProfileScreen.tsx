import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../stores/authStore';
import { colors } from '../theme';

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [busy, setBusy] = useState(false);

  const handleLogout = async () => {
    setBusy(true);

    try {
      await logout();
    } catch {
      Alert.alert('Error', 'No se pudo cerrar la sesion.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <Ionicons
        name="person-circle-outline"
        size={100}
        color={colors.primary}
      />

      <Text style={styles.title}>
        {user?.firstName} {user?.lastName}
      </Text>

      <Text style={styles.email}>{user?.email}</Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Mi cuenta</Text>
        <Text style={styles.info}>Usuario: {user?.username}</Text>
        <Text style={styles.info}>Dominio: Panaderia</Text>
        <Text style={styles.info}>Modulo: Catalogo de productos</Text>
        <Text style={styles.status}>Sesion autenticada con JWT</Text>
      </View>

      <TouchableOpacity
        disabled={busy}
        style={styles.button}
        onPress={() => void handleLogout()}
      >
        <Ionicons
          name="log-out-outline"
          size={24}
          color={colors.surface}
        />
        <Text style={styles.buttonText}>
          {busy ? 'Cerrando sesion...' : 'Cerrar sesion'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    backgroundColor: colors.background,
    gap: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary,
  },
  email: {
    color: colors.textSecondary,
  },
  card: {
    alignSelf: 'stretch',
    backgroundColor: colors.surface,
    padding: 20,
    borderRadius: 12,
    gap: 12,
    elevation: 2,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  info: {
    color: colors.text,
    fontSize: 15,
  },
  status: {
    color: colors.success,
    fontWeight: 'bold',
  },
  button: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.danger,
    padding: 16,
    borderRadius: 10,
    gap: 10,
  },
  buttonText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
});
