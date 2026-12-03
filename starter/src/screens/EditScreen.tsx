import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../navigation/types';

import FormField from '../components/FormField';

import {
  itemSchema,
  defaultFormValues,
  categories,
  emojis,
} from '../schemas/itemSchemas';

import type {
  ItemFormInput,
  ItemFormData,
} from '../schemas/itemSchemas';

import {
  useItemById,
  useUpdateItem,
} from '../hooks/useItems';

import { colors, spacing, radius } from '../theme';

type Props = NativeStackScreenProps<
  HomeStackParamList,
  'Edit'
>;

export default function EditScreen({
  route,
  navigation,
}: Props) {
  const { productId } = route.params;

  const {
    data: product,
    isLoading,
    isError,
    refetch,
  } = useItemById(productId);

  const mutation = useUpdateItem();

  const initializedId = useRef<string | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setError,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<ItemFormInput, unknown, ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: defaultFormValues,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  // Cargar los datos existentes del producto.
  useEffect(() => {
    if (product && initializedId.current !== product.id) {
      reset({
        name: product.name,
        description: product.description,
        price: String(product.price),
        stock: String(product.stock),

        category:
          categories.find(
            (item) => item === product.category
          ) ?? 'Panadería',

        emoji:
          emojis.find(
            (item) => item === product.emoji
          ) ?? '🍞',
      });

      initializedId.current = product.id;
    }
  }, [product, reset]);

  const name = watch('name');
  const emoji = watch('emoji');

  const isBusy = isSubmitting || mutation.isPending;

  // Enviar los cambios mediante PUT.
  const onSubmit = async (data: ItemFormData) => {
    try {
      await mutation.mutateAsync({
        id: productId,
        product: {
          ...data,
          available: data.stock > 0,
        },
      });

      navigation.goBack();

    } catch (error: unknown) {
      setError('root.server', {
        type: 'server',
        message:
          error instanceof Error
            ? error.message
            : 'No fue posible actualizar el producto.',
      });
    }
  };

  // Estado de carga.
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />

        <Text style={styles.statusText}>
          Cargando producto...
        </Text>
      </View>
    );
  }

  // Estado de error.
  if (isError && !product) {
    return (
      <View style={styles.center}>
        <Ionicons
          name="cloud-offline-outline"
          size={65}
          color={colors.danger}
        />

        <Text style={styles.errorTitle}>
          Error de conexión
        </Text>

        <Text style={styles.statusText}>
          No fue posible cargar el producto.
        </Text>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => {
            void refetch();
          }}
        >
          <Text style={styles.buttonText}>
            Reintentar
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Producto no encontrado.
  if (!product) {
    return (
      <View style={styles.center}>
        <Ionicons
          name="alert-circle-outline"
          size={65}
          color={colors.danger}
        />

        <Text style={styles.errorTitle}>
          Producto no encontrado
        </Text>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>
            Regresar
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Editar producto
      </Text>

      <Text style={styles.subtitle}>
        Modifica la información del producto seleccionado.
      </Text>

      <View style={styles.infoBanner}>
        <Ionicons
          name="create-outline"
          size={24}
          color={colors.primary}
        />

        <Text style={styles.infoText}>
          Actualización mediante PUT
        </Text>
      </View>

      <View style={styles.preview}>
        <Text style={styles.previewEmoji}>
          {emoji}
        </Text>

        <Text style={styles.previewName}>
          {name.trim() || 'Producto'}
        </Text>

        <Text style={styles.productId}>
          ID del producto: {productId}
        </Text>
      </View>

      <View style={styles.form}>

        <FormField
          control={control}
          name="name"
          label="Nombre del producto"
          placeholder="Nombre del producto"
          maxLength={80}
          editable={!isBusy}
        />

        <FormField
          control={control}
          name="description"
          label="Descripción"
          placeholder="Descripción del producto"
          multiline
          maxLength={300}
          editable={!isBusy}
        />

        <FormField
          control={control}
          name="price"
          label="Precio (COP)"
          placeholder="Ej: 4500"
          keyboardType="numeric"
          editable={!isBusy}
        />

        <FormField
          control={control}
          name="stock"
          label="Cantidad en inventario"
          placeholder="Ej: 20"
          keyboardType="numeric"
          editable={!isBusy}
        />

        <Controller
          control={control}
          name="category"
          render={({ field, fieldState }) => (
            <View style={styles.fieldContainer}>

              <Text style={styles.label}>
                Categoría
              </Text>

              <View style={styles.options}>
                {categories.map((item) => (
                  <TouchableOpacity
                    key={item}
                    disabled={isBusy}
                    onPress={() => field.onChange(item)}
                    style={[
                      styles.categoryButton,
                      field.value === item &&
                        styles.selectedOption,
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        field.value === item &&
                          styles.selectedText,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {fieldState.error && (
                <Text style={styles.errorText}>
                  {fieldState.error.message}
                </Text>
              )}

            </View>
          )}
        />

        <Controller
          control={control}
          name="emoji"
          render={({ field, fieldState }) => (
            <View style={styles.fieldContainer}>

              <Text style={styles.label}>
                Ícono del producto
              </Text>

              <View style={styles.options}>
                {emojis.map((item) => (
                  <TouchableOpacity
                    key={item}
                    disabled={isBusy}
                    onPress={() => field.onChange(item)}
                    style={[
                      styles.emojiButton,
                      field.value === item &&
                        styles.selectedOption,
                    ]}
                  >
                    <Text style={styles.emojiText}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {fieldState.error && (
                <Text style={styles.errorText}>
                  {fieldState.error.message}
                </Text>
              )}

            </View>
          )}
        />

        {errors.root?.server?.message && (
          <View style={styles.errorContainer}>
            <Ionicons
              name="alert-circle-outline"
              size={23}
              color={colors.danger}
            />

            <Text style={styles.serverError}>
              {errors.root.server.message}
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.submitButton,
            isBusy && styles.disabledButton,
          ]}
          onPress={() => {
            void handleSubmit(onSubmit)();
          }}
          disabled={isBusy}
        >
          {isBusy ? (
            <>
              <ActivityIndicator
                color={colors.surface}
              />

              <Text style={styles.buttonText}>
                Guardando cambios...
              </Text>
            </>
          ) : (
            <>
              <Ionicons
                name="save-outline"
                size={23}
                color={colors.surface}
              />

              <Text style={styles.buttonText}>
                Guardar cambios
              </Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          disabled={isBusy}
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

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.lg,
    gap: spacing.md,
  },

  statusText: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
  },

  errorTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.danger,
    textAlign: 'center',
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
    marginBottom: spacing.md,
  },

  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3E5D5',
    padding: spacing.md,
    borderRadius: radius.sm,
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },

  infoText: {
    flex: 1,
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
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
    textAlign: 'center',
  },

  productId: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: spacing.sm,
  },

  form: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  fieldContainer: {
    marginBottom: spacing.lg,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },

  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },

  categoryButton: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.sm + 4,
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

  errorText: {
    color: colors.danger,
    fontSize: 12,
    marginTop: spacing.sm,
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

  serverError: {
    flex: 1,
    color: colors.danger,
    fontSize: 14,
  },

  submitButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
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