import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../navigation/types';
import type { Product } from '../types';

import { products } from '../data/mockData';
import { useSavedStore } from '../stores/savedStore';
import { colors, spacing, radius } from '../theme';

type Props = NativeStackScreenProps<
  HomeStackParamList,
  'Home'
>;

export default function HomeScreen({ navigation }: Props) {
  const savedItems = useSavedStore((state) => state.items);
  const addItem = useSavedStore((state) => state.addItem);
  const removeItem = useSavedStore((state) => state.removeItem);

  const availableProducts = products.filter(
    (product) => product.available
  ).length;

  const formatPrice = (price: number) =>
    `$${price.toLocaleString('es-CO')}`;

  const renderProduct = ({ item }: { item: Product }) => {
    const isSaved = savedItems.some(
      (product) => product.id === item.id
    );

    return (
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.productContent}
          onPress={() =>
            navigation.navigate('Detail', {
              productId: item.id,
            })
          }
        >
          <Text style={styles.emoji}>{item.emoji}</Text>

          <View style={styles.productInfo}>
            <Text style={styles.productName}>
              {item.name}
            </Text>

            <Text style={styles.category}>
              {item.category}
            </Text>

            <Text style={styles.price}>
              {formatPrice(item.price)}
            </Text>

            <Text
              style={[
                styles.availability,
                {
                  color: item.available
                    ? colors.success
                    : colors.danger,
                },
              ]}
            >
              {item.available ? 'Disponible' : 'Agotado'}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={!item.available}
          style={[
            styles.button,
            isSaved && styles.removeButton,
            !item.available && styles.disabledButton,
          ]}
          onPress={() =>
            isSaved
              ? removeItem(item.id)
              : addItem(item)
          }
        >
          <Text style={styles.buttonText}>
            {!item.available
              ? 'Agotado'
              : isSaved
              ? 'Quitar'
              : 'Guardar'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>
              Panadería Artesanal
            </Text>

            <Text style={styles.subtitle}>
              Productos frescos todos los días
            </Text>

            <View style={styles.statsContainer}>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>
                  {products.length}
                </Text>
                <Text style={styles.statLabel}>
                  Productos
                </Text>
              </View>

              <View style={styles.stat}>
                <Text style={styles.statNumber}>
                  {availableProducts}
                </Text>
                <Text style={styles.statLabel}>
                  Disponibles
                </Text>
              </View>

              <View style={styles.stat}>
                <Text style={styles.statNumber}>
                  {savedItems.length}
                </Text>
                <Text style={styles.statLabel}>
                  Guardados
                </Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>
              Nuestro catálogo
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No hay productos disponibles.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  list: {
    padding: spacing.md,
  },

  header: {
    marginBottom: spacing.md,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.md,
    marginVertical: spacing.lg,
  },

  stat: {
    flex: 1,
    alignItems: 'center',
  },

  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.surface,
  },

  statLabel: {
    fontSize: 12,
    color: colors.surface,
    marginTop: spacing.xs,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: colors.text,
  },

  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },

  productContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  emoji: {
    fontSize: 48,
    marginRight: spacing.md,
  },

  productInfo: {
    flex: 1,
  },

  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },

  category: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },

  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.xs,
  },

  availability: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: spacing.xs,
  },

  button: {
    backgroundColor: colors.primary,
    padding: spacing.sm + 4,
    borderRadius: radius.sm,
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
    fontWeight: 'bold',
    fontSize: 15,
  },

  emptyText: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginTop: spacing.lg,
  },
});