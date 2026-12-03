import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import type { Product } from '../types';
import { useSavedStore } from '../stores/savedStore';
import { colors, spacing, radius } from '../theme';

export default function SavedScreen() {
  const items = useSavedStore((state) => state.items);

  const removeItem = useSavedStore(
    (state) => state.removeItem
  );

  const clearAll = useSavedStore(
    (state) => state.clearAll
  );

  const total = items.reduce(
    (sum, product) => sum + product.price,
    0
  );

  const formatPrice = (price: number) =>
    `$${price.toLocaleString('es-CO')}`;

  const renderProduct = ({ item }: { item: Product }) => (
    <View style={styles.card}>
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
      </View>

      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => removeItem(item.id)}
        accessibilityLabel={`Quitar ${item.name}`}
      >
        <Ionicons
          name="trash-outline"
          size={22}
          color={colors.danger}
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}

        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>
              Mi carrito
            </Text>

            <Text style={styles.subtitle}>
              Tus productos guardados
            </Text>

            <View style={styles.summary}>
              <View>
                <Text style={styles.summaryLabel}>
                  Productos guardados
                </Text>

                <Text style={styles.summaryNumber}>
                  {items.length}
                </Text>
              </View>

              <Ionicons
                name="cart-outline"
                size={42}
                color={colors.surface}
              />
            </View>

            {items.length > 0 && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={clearAll}
              >
                <Ionicons
                  name="trash-outline"
                  size={20}
                  color={colors.danger}
                />

                <Text style={styles.clearButtonText}>
                  Limpiar todo
                </Text>
              </TouchableOpacity>
            )}
          </View>
        }

        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="cart-outline"
              size={90}
              color={colors.disabled}
            />

            <Text style={styles.emptyTitle}>
              Tu carrito está vacío
            </Text>

            <Text style={styles.emptyText}>
              Agrega productos desde la pantalla Home
              o desde el detalle de un producto.
            </Text>
          </View>
        }
      />

      {items.length > 0 && (
        <View style={styles.footer}>
          <View>
            <Text style={styles.totalLabel}>
              Total del carrito
            </Text>

            <Text style={styles.totalPrice}>
              {formatPrice(total)}
            </Text>
          </View>

          <View style={styles.currencyBadge}>
            <Text style={styles.currencyText}>
              COP
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  list: {
    flexGrow: 1,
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

  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.primary,
    padding: spacing.lg,
    borderRadius: radius.md,
    marginTop: spacing.lg,
  },

  summaryLabel: {
    fontSize: 14,
    color: colors.surface,
  },

  summaryNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.surface,
    marginTop: spacing.xs,
  },

  clearButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: radius.sm,
    padding: spacing.md,
    marginTop: spacing.md,
    gap: spacing.sm,
  },

  clearButtonText: {
    color: colors.danger,
    fontWeight: 'bold',
    fontSize: 14,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },

  emoji: {
    fontSize: 45,
    marginRight: spacing.md,
  },

  productInfo: {
    flex: 1,
  },

  productName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
  },

  category: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },

  price: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.xs,
  },

  removeButton: {
    backgroundColor: '#FFEBEE',
    padding: spacing.sm + 4,
    borderRadius: radius.sm,
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    marginTop: spacing.xl,
  },

  emptyTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.md,
    textAlign: 'center',
  },

  emptyText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: spacing.sm,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },

  totalLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  totalPrice: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.xs,
  },

  currencyBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },

  currencyText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
});