
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';

import * as SecureStore from 'expo-secure-store';
import { colors } from '../theme';

const PIN_KEY = 'panaderia.security.pin';

export default function SecuritySettings() {
  const [pin, setPin] = useState('');
  const [hasPin, setHasPin] = useState(false);
  const [busy, setBusy] = useState(false);

  const checkPin = async () => {
    try {
      const savedPin = await SecureStore.getItemAsync(PIN_KEY);
      setHasPin(savedPin !== null);
    } catch {
      Alert.alert('Error', 'No se pudo consultar el PIN.');
    }
  };

  useEffect(() => {
    void checkPin();
  }, []);

  const savePin = async () => {
    if (!/^\d{4}$/.test(pin)) {
      Alert.alert('PIN inválido', 'Ingresa cuatro números.');
      return;
    }

    setBusy(true);

    try {
      await SecureStore.setItemAsync(PIN_KEY, pin);

      setPin('');
      setHasPin(true);

      Alert.alert('Correcto', 'PIN guardado de forma segura.');
    } catch {
      Alert.alert('Error', 'No se pudo guardar el PIN.');
    } finally {
      setBusy(false);
    }
  };

  const deletePin = async () => {
    setBusy(true);

    try {
      await SecureStore.deleteItemAsync(PIN_KEY);
      setPin('');
      setHasPin(false);

      Alert.alert('Correcto', 'PIN eliminado.');
    } catch {
      Alert.alert('Error', 'No se pudo eliminar el PIN.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        Seguridad de la panadería
      </Text>

      <Text style={styles.description}>
        PIN de caja simulado para demostrar SecureStore.
      </Text>

      <Text style={styles.status}>
        {hasPin ? 'PIN registrado' : 'No hay PIN registrado'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="PIN de cuatro dígitos"
        placeholderTextColor={colors.textSecondary}
        keyboardType="number-pad"
        secureTextEntry
        maxLength={4}
        value={pin}
        onChangeText={setPin}
      />

      <TouchableOpacity
        disabled={busy}
        style={styles.button}
        onPress={() => void savePin()}
      >
        <Text style={styles.buttonText}>Guardar PIN</Text>
      </TouchableOpacity>

      {hasPin && (
        <TouchableOpacity
          disabled={busy}
          style={[
            styles.button,
            { backgroundColor: colors.danger },
          ]}
          onPress={() => void deletePin()}
        >
          <Text style={styles.buttonText}>Eliminar PIN</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    gap: 12,
    elevation: 2,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.primary,
  },
  description: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  status: {
    color: colors.success,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    color: colors.text,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
});
