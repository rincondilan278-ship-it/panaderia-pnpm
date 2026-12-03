import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../navigation/types';

import type {
  ProductCategory,
  CreateProductInput,
} from '../types';

import { useCreateItem } from '../hooks/useCreateItems';
import { colors, spacing, radius } from '../theme';

type Props = NativeStackScreenProps<
  HomeStackParamList,
  'Create'
>;

const categories: ProductCategory[] = [
  'Panadería',
  'Pastelería',
  'Bebidas',
  'Repostería',
];

const emojis = [
  '🍞',
  '🥐',
  '🥖',
  '🧀',
  '🍰',
  '🍩',
  '🍪',
  '☕',
];

export default function CreateScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');

  const [category, setCategory] =
    useState<ProductCategory>('Panadería');

  const [emoji, setEmoji] = useState('🍞');
  const [formError, setFormError] = useState('');

  const mutation = useCreateItem();

  const handleCreate = () => {
    setFormError('');

    if (mutation.isPending) {
      return;
    }

    const numericPrice = Number(price);
    const numericStock = Number(stock);

    // VALIDAR NOMBRE
    if (!name.trim()) {
      setFormError('Escribe el nombre del producto.');
      return;
    }

    // VALIDAR DESCRIPCIÓN
    if (!description.trim()) {
      setFormError('Escribe una descripción.');
      return;
    }

    // VALIDAR PRECIO
    if (
      !price.trim() ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0
    ) {
      setFormError('Ingresa un precio válido mayor a cero.');
      return;
    }

    // VALIDAR INVENTARIO
    if (
      !stock.trim() ||
      !Number.isSafeInteger(numericStock) ||
      numericStock < 0
    ) {
      setFormError('Ingresa una cantidad válida de inventario.');
      return;
    }

    const newProduct: CreateProductInput = {
      name: name.trim(),
      description: description.trim(),
      price: numericPrice,
      stock: numericStock,
      category,
      available: numericStock > 0,
      emoji,
    };

    mutation.mutate(newProduct, {
      onSuccess: () => {
        navigation.goBack();
      },

      onError: (error) => {
        setFormError(
          'No se pudo crear el producto: ' + error.message
        );
      },
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Registrar producto
      </Text>

      <Text style={styles.subtitle}>
        Agrega un nuevo producto al catálogo online.
      </Text>

      <View style={styles.preview}>
        <Text style={styles.previewEmoji}>
          {emoji}
        </Text>

        <Text style={styles.previewName}>
          {name.trim() || 'Nuevo producto'}
        </Text>
      </View>

      <View style={styles.form}>

        <Text style={styles.label}>
          Nombre del producto
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Ej: Pan de chocolate"
          placeholderTextColor={colors.textSecondary}
          value={name}
          onChangeText={setName}
          editable={!mutation.isPending}
          maxLength={80}
        />

        <Text style={styles.label}>
          Descripción
        </Text>

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Describe el producto..."
          placeholderTextColor={colors.textSecondary}
          value={description}
          onChangeText={setDescription}
          multiline
          editable={!mutation.isPending}
          maxLength={300}
        />

        <Text style={styles.label}>
          Precio en pesos colombianos (COP)
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Ej: 4500"
          placeholderTextColor={colors.textSecondary}
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
          editable={!mutation.isPending}
        />

        <Text style={styles.label}>
          Cantidad en inventario
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Ej: 20"
          placeholderTextColor={colors.textSecondary}
          value={stock}
          onChangeText={setStock}
          keyboardType="numeric"
          editable={!mutation.isPending}
        />

        <Text style={styles.label}>
          Categoría
        </Text>

        <View style={styles.options}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item}
              disabled={mutation.isPending}
              style={[
                styles.categoryButton,
                category === item && styles.selectedOption,
              ]}
              onPress={() => setCategory(item)}
            >
              <Text
                style={[
                  styles.optionText,
                  category === item && styles.selectedText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>
          Selecciona un ícono
        </Text>

        <View style={styles.options}>
          {emojis.map((item) => (
            <TouchableOpacity
              key={item}
              disabled={mutation.isPending}
              style={[
                styles.emojiButton,
                emoji === item && styles.selectedOption,
              ]}
              onPress={() => setEmoji(item)}
            >
              <Text style={styles.emojiText}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {formError !== '' && (
          <View style={styles.errorContainer}>
            <Ionicons
              name="alert-circle-outline"
              size={22}
              color={colors.danger}
            />

            <Text style={styles.errorText}>
              {formError}
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.submitButton,
            mutation.isPending && styles.disabledButton,
          ]}
          onPress={handleCreate}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? (
            <>
              <ActivityIndicator color={colors.surface} />

              <Text style={styles.buttonText}>
                Guardando producto...
              </Text>
            </>
          ) : (
            <>
              <Ionicons
                name="cloud-upload-outline"
                size={23}
                color={colors.surface}
              />

              <Text style={styles.buttonText}>
                Crear producto
              </Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          disabled={mutation.isPending}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>
            Cancelar
          </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    padding: spacing.md,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },

  preview: {
    backgroundColor: '#F3E5D5',
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },

  previewEmoji: {
    fontSize: 85,
  },

  previewName: {
    fontSize: 21,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.sm,
  },

  form: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },

  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    color: colors.text,
    fontSize: 16,
    marginBottom: spacing.lg,
  },

  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },

  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },

  categoryButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.sm + 4,
    backgroundColor: colors.background,
  },

  optionText: {
    color: colors.primary,
    fontWeight: '600',
  },

  selectedOption: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  selectedText: {
    color: colors.surface,
  },

  emojiButton: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    width: 55,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emojiText: {
    fontSize: 30,
  },

  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBEE',
    padding: spacing.md,
    borderRadius: radius.sm,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },

  errorText: {
    flex: 1,
    color: colors.danger,
    fontSize: 14,
  },

  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    gap: spacing.sm,
  },

  disabledButton: {
    backgroundColor: colors.disabled,
  },

  buttonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
  },

  cancelButton: {
    alignItems: 'center',
    padding: spacing.md,
    marginTop: spacing.sm,
  },

  cancelText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});