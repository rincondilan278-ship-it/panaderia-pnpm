import React from 'react';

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
import { colors, spacing, radius } from '../theme';

type Props = NativeStackScreenProps<
  HomeStackParamList,
  'Home'
>;

export default function HomeScreen({ navigation }: Props) {
  const {
    data = [],
    isLoading,
    isError,
    isFetching,
    error,
    refetch,
  } = useItems();

  const availableProducts = data.filter(
    (product) => product.available
  ).length;

  const totalStock = data.reduce(
    (total, product) => total + product.stock,
    0
  );

  const formatPrice = (price: number) =>
    `$${price.toLocaleString('es-CO')}`;

  // ESTADO DE CARGA
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />

        <Text style={styles.stateTitle}>
          Cargando productos...
        </Text>

        <Text style={styles.stateDescription}>
          Consultando el catálogo de la panadería.
        </Text>
      </View>
    );
  }

  // ESTADO DE ERROR
  if (isError) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons
          name="cloud-offline-outline"
          size={80}
          color={colors.danger}
        />

        <Text style={styles.stateTitle}>
          Error de conexión
        </Text>

        <Text style={styles.stateDescription}>
          No fue posible obtener los productos.
        </Text>

        <Text style={styles.stateDescription}>
          {error?.message}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? (
            <ActivityIndicator color={colors.surface} />
          ) : (
            <Text style={styles.buttonText}>
              Reintentar
            </Text>
          )}
        </TouchableOpacity>
      </View>
    );
  }

  // TARJETA DE PRODUCTO
  const renderProduct = ({ item }: { item: ApiProduct }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('Detail', {
          productId: item.id,
        })
      }
    >
      <View style={styles.emojiContainer}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>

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

        <Text style={styles.stock}>
          Stock: {item.stock} unidades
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

      <Ionicons
        name="chevron-forward"
        size={24}
        color={colors.primary}
      />
    </TouchableOpacity>
  );

  // PANTALLA PRINCIPAL
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}

        refreshing={isFetching}
        onRefresh={refetch}

        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>
              Panadería Artesanal
            </Text>

            <Text style={styles.subtitle}>
              Catálogo de productos online
            </Text>

            <View style={styles.connection}>
              <Ionicons
                name="cloud-done-outline"
                size={20}
                color={colors.success}
              />

              <Text style={styles.connectionText}>
                Datos obtenidos desde la API
              </Text>
            </View>

            <View style={styles.statsContainer}>
              <View style={styles.stat}>
                <Text style={styles.statNumber}>
                  {data.length}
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
                  {totalStock}
                </Text>
                <Text style={styles.statLabel}>
                  Inventario
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={() =>
                navigation.navigate('Create')
              }
            >
              <Ionicons
                name="add-circle-outline"
                size={23}
                color={colors.surface}
              />

              <Text style={styles.buttonText}>
                Crear producto
              </Text>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>
              Nuestro catálogo
            </Text>
          </View>
        }

        // ESTADO VACÍO
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="cube-outline"
              size={75}
              color={colors.disabled}
            />

            <Text style={styles.stateTitle}>
              No hay productos
            </Text>

            <Text style={styles.stateDescription}>
              Registra el primer producto de la panadería.
            </Text>
          </View>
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

  connection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },

  connectionText: {
    fontSize: 13,
    color: colors.success,
    fontWeight: '600',
  },

  statsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    marginVertical: spacing.lg,
  },

  stat: {
    flex: 1,
    alignItems: 'center',
  },

  statNumber: {
    fontSize: 25,
    fontWeight: 'bold',
    color: colors.surface,
  },

  statLabel: {
    fontSize: 12,
    color: colors.surface,
    marginTop: spacing.xs,
  },

  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    gap: spacing.sm,
    marginVertical: spacing.sm,
  },

  buttonText: {
    color: colors.surface,
    fontWeight: 'bold',
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.lg,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },

  emojiContainer: {
    backgroundColor: '#F3E5D5',
    width: 75,
    height: 85,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },

  emoji: {
    fontSize: 40,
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
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: spacing.xs,
  },

  stock: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },

  availability: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: spacing.xs,
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.xl,
  },

  emptyContainer: {
    alignItems: 'center',
    padding: spacing.xl,
  },

  stateTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginTop: spacing.md,
  },

  stateDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginVertical: spacing.sm,
    lineHeight: 22,
  },
});