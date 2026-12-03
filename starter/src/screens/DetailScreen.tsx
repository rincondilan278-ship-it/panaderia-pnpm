import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../navigation/types';

import { products } from '../data/mockData';
import { useSavedStore } from '../stores/savedStore';
import { colors, spacing, radius } from '../theme';

type Props = NativeStackScreenProps<
  HomeStackParamList,
  'Detail'
>;

export default function DetailScreen({ route, navigation }: Props) {
  const { productId } = route.params;

  const product = products.find(
    (item) => item.id === productId
  );

  const isSaved = useSavedStore(
    (state) => state.isItemSaved(productId)
  );

  const addItem = useSavedStore((state) => state.addItem);
  const removeItem = useSavedStore((state) => state.removeItem);

  if (!product) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>
          Producto no encontrado
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>
            Volver al catálogo
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleSave = () => {
    if (isSaved) {
      removeItem(product.id);
    } else {
      addItem(product);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.imageContainer}>
        <Text style={styles.emoji}>
          {product.emoji}
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.category}>
          {product.category}
        </Text>

        <Text style={styles.title}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          ${product.price.toLocaleString('es-CO')}
        </Text>

        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: product.available
                ? '#E8F5E9'
                : '#FFEBEE',
            },
          ]}
        >
          <Text
            style={{
              color: product.available
                ? colors.success
                : colors.danger,
              fontWeight: 'bold',
            }}
          >
            {product.available ? 'Disponible' : 'Agotado'}
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Descripción del producto
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Información adicional
        </Text>

        <Text style={styles.infoText}>
          Código del producto: #{product.id}
        </Text>

        <Text style={styles.infoText}>
          Categoría: {product.category}
        </Text>

        <Text style={styles.infoText}>
          Disponibilidad: {product.available ? 'En stock' : 'Sin stock'}
        </Text>
      </View>

      {isSaved && (
        <View style={styles.savedMessage}>
          <Text style={styles.savedMessageText}>
            Este producto está guardado en tu carrito.
          </Text>
        </View>
      )}

      <TouchableOpacity
        disabled={!product.available && !isSaved}
        style={[
          styles.button,
          isSaved && styles.removeButton,
          !product.available && !isSaved && styles.disabledButton,
        ]}
        onPress={handleSave}
      >
        <Text style={styles.buttonText}>
          {isSaved
            ? 'Quitar del carrito'
            : product.available
            ? 'Guardar en el carrito'
            : 'Producto agotado'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>
          Volver al catálogo
        </Text>
      </TouchableOpacity>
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

  imageContainer: {
    height: 210,
    backgroundColor: '#F3E5D5',
    borderRadius: radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },

  emoji: {
    fontSize: 110,
  },

  infoCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },

  category: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.secondary,
    textTransform: 'uppercase',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.sm,
  },

  price: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colors.primary,
    marginVertical: spacing.md,
  },

  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.lg,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },

  description: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
  },

  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },

  savedMessage: {
    backgroundColor: '#E8F5E9',
    padding: spacing.md,
    borderRadius: radius.sm,
    marginTop: spacing.md,
  },

  savedMessageText: {
    color: colors.success,
    fontWeight: '600',
    textAlign: 'center',
  },

  button: {
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
    marginTop: spacing.md,
  },

  removeButton: {
    backgroundColor: colors.danger,
  },

  disabledButton: {
    backgroundColor: colors.disabled,
  },

  buttonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
  },

  backButton: {
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.md,
    alignItems: 'center',
    marginTop: spacing.md,
  },

  backButtonText: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 16,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.background,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
  },
});