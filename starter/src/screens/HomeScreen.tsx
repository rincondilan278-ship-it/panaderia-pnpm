
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../navigation/types';
import type { ApiProduct } from '../types';

import { useItems } from '../hooks/useItems';
import { usePreferences } from '../hooks/usePreferences';
import { colors, spacing, radius } from '../theme';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const {
    data: products = [],
    isLoading,
    isError,
    isFetching,
    isOffline,
    refetch,
  } = useItems();

  const {
    sortOrder,
    compactMode,
    itemsPerPage,
  } = usePreferences();

  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [sortOrder, itemsPerPage]);

  // Ordenamiento según las preferencias MMKV
  const sortedProducts = [...products].sort((a, b) => {
    switch (sortOrder) {
      case 'price-asc':
        return a.price - b.price;

      case 'price-desc':
        return b.price - a.price;

      case 'stock':
        return b.stock - a.stock;

      case 'name':
      default:
        return a.name.localeCompare(b.name, 'es');
    }
  });

  // Paginación
  const totalPages = Math.max(
    1,
    Math.ceil(sortedProducts.length / itemsPerPage)
  );

  const currentPage = Math.min(page, totalPages);

  const visibleProducts = sortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const availableProducts = products.filter(
    (product) => product.available
  ).length;

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const formatPrice = (price: number): string => {
    return price.toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    });
  };

  const renderProduct = ({ item }: { item: ApiProduct }) => (
    <View style={styles.productCard}>

      <TouchableOpacity
        style={[
          styles.productInfo,
          compactMode && { padding: spacing.sm },
        ]}
        onPress={() =>
          navigation.navigate('Detail', {
            productId: item.id,
          })
        }
      >
        <View
          style={[
            styles.emojiContainer,
            compactMode && {
              width: 45,
              height: 45,
            },
          ]}
        >
          <Text
            style={[
              styles.emoji,
              compactMode && { fontSize: 26 },
            ]}
          >
            {item.emoji}
          </Text>
        </View>

        <View style={styles.productContent}>
          <Text style={styles.productName}>
            {item.name}
          </Text>

          {!compactMode && (
            <Text style={styles.category}>
              {item.category}
            </Text>
          )}

          <Text style={styles.price}>
            {formatPrice(item.price)}
          </Text>

          {!compactMode && (
            <>
              <Text style={styles.stock}>
                Inventario: {item.stock} unidades
              </Text>

              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor: item.available
                      ? '#E8F5E9'
                      : '#FFEBEE',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.statusBadgeText,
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
            </>
          )}
        </View>

        <Ionicons
          name="chevron-forward"
          size={22}
          color={colors.textSecondary}
        />
      </TouchableOpacity>

      <View style={styles.divider} />

      <TouchableOpacity
        style={[
          styles.editButton,
          compactMode && { padding: spacing.sm },
        ]}
        onPress={() =>
          navigation.navigate('Edit', {
            productId: item.id,
          })
        }
      >
        <Ionicons
          name="create-outline"
          size={21}
          color={colors.primary}
        />

        <Text style={styles.editButtonText}>
          Editar producto
        </Text>
      </TouchableOpacity>
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />

        <Text style={styles.message}>
          Cargando productos...
        </Text>
      </View>
    );
  }

  if (isError && products.length === 0) {
    return (
      <View style={styles.center}>
        <Ionicons
          name="cloud-offline-outline"
          size={70}
          color={colors.danger}
        />

        <Text style={styles.errorTitle}>
          Error de conexión
        </Text>

        <Text style={styles.message}>
          No fue posible cargar los productos.
        </Text>

        <TouchableOpacity
          style={styles.createButton}
          onPress={() => {
            void refetch();
          }}
        >
          <Text style={styles.createButtonText}>
            Reintentar
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={visibleProducts}
      keyExtractor={(item) => item.id}
      renderItem={renderProduct}
      refreshing={isFetching && !isLoading}
      onRefresh={() => {
        void refetch();
      }}
      showsVerticalScrollIndicator={false}

      ListHeaderComponent={
        <View>
          <Text style={styles.title}>
            Nuestra panadería
          </Text>

          <Text style={styles.subtitle}>
            Administración del catálogo de productos
          </Text>

          <View style={styles.weekBanner}>
            <Ionicons
              name="save-outline"
              size={26}
              color={colors.success}
            />

            <View style={styles.bannerContent}>
              <Text style={styles.weekTitle}>
                Week 07 — Persistencia Local
              </Text>

              <Text style={styles.weekText}>
                Preferencias guardadas con MMKV
              </Text>
            </View>
          </View>


{isOffline && (
  <View
    style={{
      backgroundColor: '#FFF3CD',
      borderRadius: radius.md,
      padding: spacing.md,
      marginBottom: spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    }}
  >
    <Ionicons
      name="cloud-offline-outline"
      size={26}
      color="#856404"
    />

    <View style={{ flex: 1 }}>
      <Text
        style={{
          fontWeight: 'bold',
          color: '#856404',
        }}
      >
        Mostrando datos sin red
      </Text>

      <Text
        style={{
          fontSize: 12,
          color: '#856404',
          marginTop: 4,
        }}
      >
        Estás consultando el último catálogo guardado.
      </Text>
    </View>
  </View>
)}


          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Ionicons
                name="cube-outline"
                size={24}
                color={colors.primary}
              />

              <Text style={styles.statNumber}>
                {products.length}
              </Text>

              <Text style={styles.statLabel}>
                Productos
              </Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons
                name="checkmark-circle-outline"
                size={24}
                color={colors.success}
              />

              <Text style={styles.statNumber}>
                {availableProducts}
              </Text>

              <Text style={styles.statLabel}>
                Disponibles
              </Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons
                name="layers-outline"
                size={24}
                color={colors.secondary}
              />

              <Text style={styles.statNumber}>
                {totalStock}
              </Text>

              <Text style={styles.statLabel}>
                Inventario
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.createButton}
            onPress={() => navigation.navigate('Create')}
          >
            <Ionicons
              name="add-circle-outline"
              size={25}
              color={colors.surface}
            />

            <Text style={styles.createButtonText}>
              Nuevo producto
            </Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>
            Catálogo de productos
          </Text>

          <Text style={styles.sectionSubtitle}>
            Mostrando {visibleProducts.length} de {products.length}
            {' productos · '}
            {compactMode ? 'Modo compacto' : 'Modo completo'}
          </Text>
        </View>
      }

      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <Ionicons
            name="basket-outline"
            size={65}
            color={colors.textSecondary}
          />

          <Text style={styles.emptyTitle}>
            No hay productos registrados
          </Text>

          <Text style={styles.message}>
            Agrega el primer producto de la panadería.
          </Text>
        </View>
      }

      ListFooterComponent={
        <View>
          {products.length > 0 && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: spacing.sm,
                paddingVertical: spacing.md,
              }}
            >
              <TouchableOpacity
                disabled={currentPage <= 1}
                onPress={() => setPage(currentPage - 1)}
                style={{
                  backgroundColor:
                    currentPage <= 1
                      ? colors.disabled
                      : colors.primary,
                  padding: spacing.sm,
                  borderRadius: radius.sm,
                }}
              >
                <Text style={{ color: colors.surface }}>
                  Anterior
                </Text>
              </TouchableOpacity>

              <Text style={styles.message}>
                {currentPage} de {totalPages}
              </Text>

              <TouchableOpacity
                disabled={currentPage >= totalPages}
                onPress={() => setPage(currentPage + 1)}
                style={{
                  backgroundColor:
                    currentPage >= totalPages
                      ? colors.disabled
                      : colors.primary,
                  padding: spacing.sm,
                  borderRadius: radius.sm,
                }}
              >
                <Text style={{ color: colors.surface }}>
                  Siguiente
                </Text>
              </TouchableOpacity>
            </View>
          )}

          <Text style={styles.footer}>
            Panadería App · Week 07
          </Text>
        </View>
      }
    />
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
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: spacing.lg,
    gap: spacing.md,
  },

  title: {
    fontSize: 29,
    fontWeight: 'bold',
    color: colors.primary,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },

  weekBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },

  bannerContent: {
    flex: 1,
  },

  weekTitle: {
    color: colors.success,
    fontSize: 15,
    fontWeight: 'bold',
  },

  weekText: {
    color: colors.success,
    fontSize: 12,
    marginTop: spacing.xs,
  },

  statsContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },

  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: 'center',
  },

  statNumber: {
    fontSize: 25,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.sm,
  },

  statLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },

  createButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: radius.md,
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },

  createButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: colors.primary,
  },

  sectionSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },

  productCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderColor: colors.border,
    borderWidth: 1,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },

  productInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },

  emojiContainer: {
    width: 75,
    height: 75,
    backgroundColor: '#F3E5D5',
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emoji: {
    fontSize: 42,
  },

  productContent: {
    flex: 1,
  },

  productName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
  },

  category: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },

  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.xs,
  },

  stock: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },

  statusBadge: {
    alignSelf: 'flex-start',
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginTop: spacing.sm,
  },

  statusBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
  },

  editButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm,
    backgroundColor: '#FFF8F0',
  },

  editButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: 'bold',
  },

  message: {
    color: colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
  },

  errorTitle: {
    color: colors.danger,
    fontSize: 23,
    fontWeight: 'bold',
  },

  emptyContainer: {
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.md,
  },

  emptyTitle: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  footer: {
    color: colors.textSecondary,
    textAlign: 'center',
    fontSize: 12,
    padding: spacing.lg,
  },
});