import React from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { loginSchema, type LoginFormData } from '../schemas/authSchema';
import { useAuthStore } from '../stores/authStore';
import { colors } from '../theme';

export default function LoginScreen() {
  const login = useAuthStore((state) => state.login);
  const lastUsername = useAuthStore((state) => state.lastUsername);

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: lastUsername,
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data);
    } catch {
      setError('root', {
        message: 'Credenciales incorrectas o error de conexion.',
      });
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>🥐</Text>
      <Text style={styles.title}>Panadería</Text>
      <Text style={styles.subtitle}>
        Sistema de administración del catálogo
      </Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Iniciar sesión</Text>

        <Text style={styles.label}>Usuario</Text>

        <Controller
          control={control}
          name="username"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              autoCapitalize="none"
              placeholder="Nombre de usuario"
            />
          )}
        />

        {errors.username && (
          <Text style={styles.error}>{errors.username.message}</Text>
        )}

        <Text style={styles.label}>Contraseña</Text>

        <Controller
          control={control}
          name="password"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry
              placeholder="Contraseña"
            />
          )}
        />

        {errors.password && (
          <Text style={styles.error}>{errors.password.message}</Text>
        )}

        {errors.root && (
          <Text style={styles.error}>{errors.root.message}</Text>
        )}

        <TouchableOpacity
          disabled={isSubmitting}
          style={styles.button}
          onPress={() => {
  void handleSubmit(onSubmit)();
}}
        >
          {isSubmitting ? (
            <ActivityIndicator color={colors.surface} />
          ) : (
            <Text style={styles.buttonText}>Ingresar</Text>
          )}
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>Week 08 - Autenticación JWT</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.background,
    gap: 12,
  },
  logo: {
    fontSize: 75,
    textAlign: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.primary,
  },
  subtitle: {
    color: colors.textSecondary,
    textAlign: 'center',
    fontSize: 13,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    gap: 10,
    elevation: 3,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primary,
  },
  label: {
    color: colors.text,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 13,
    color: colors.text,
  },
  error: {
    color: colors.danger,
    fontSize: 12,
  },
  button: {
    marginTop: 12,
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
});
