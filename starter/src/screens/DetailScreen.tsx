import React from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../navigation/types';

import { useItemById } from '../hooks/useItemById';
import { colors, spacing, radius } from '../theme';

type Props = NativeStackScreenProps<
  HomeStackParamList,
  'Detail'
>;

export default function DetailScreen({
  route,
  navigation,
}: Props) {
  const { productId } = route.params;

  const {
    data: product,
    isLoading,
    isError,
    isFetching,
    error,
    refetch,
  } = useItemById(productId);

  // ESTADO DE CARGA
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
        />

        <Text style={styles.stateTitle}>
          Cargando producto...
        </Text>

        <Text style={styles.stateDescription}>
          Consultando informaciÃ³n desde el servidor.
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
          Error al cargar el producto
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

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>
            Volver al catÃ¡logo
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // PRODUCTO NO ENCONTRADO
  if (!product) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons
          name="cube-outline"
          size={75}
          color={colors.disabled}
        />

        <Text style={styles.stateTitle}>
          Producto no encontrado
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>
            Volver al catÃ¡logo
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // DETALLE DEL PRODUCTO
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

      <View style={styles.connection}>
        <Ionicons
          name="cloud-done-outline"
          size={20}
          color={colors.success}
        />

        <Text style={styles.connectionText}>
          InformaciÃ³n obtenida desde la API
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
          ${product.price.toLocaleString('es-CO')} COP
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
            {product.available
              ? 'Disponible'
              : 'Agotado'}
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          DescripciÃ³n
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          InformaciÃ³n del inventario
        </Text>

        <View style={styles.stockContainer}>
          <Ionicons
            name="cube-outline"
            size={35}
            color={colors.primary}
          />

          <View style={styles.stockInfo}>
            <Text style={styles.stockNumber}>
              {product.stock} unidades
            </Text>

            <Text style={styles.description}>
              Existencias actuales
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          InformaciÃ³n adicional
        </Text>

        <Text style={styles.infoText}>
          CÃ³digo del producto: #{product.id}
        </Text>

        <Text style={styles.infoText}>
          CategorÃ­a: {product.category}
        </Text>

        <Text style={styles.infoText}>
          Estado: {product.available
            ? 'En stock'
            : 'Sin stock'}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => refetch()}
        disabled={isFetching}
      >
        {isFetching ? (
          <ActivityIndicator color={colors.surface} />
        ) : (
          <>
            <Ionicons
              name="refresh-outline"
              size={22}
              color={colors.surface}
            />

            <Text style={styles.buttonText}>
              Actualizar informaciÃ³n
            </Text>
          </>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>
          Volver al catÃ¡logo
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
  },

  emoji: {
    fontSize: 110,
  },

  connection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginVertical: spacing.md,
  },

  connectionText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.success,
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
    textTransform: 'uppercase',
    color: colors.secondary,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.sm,
  },

  price: {
    fontSize: 28,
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
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 23,
  },

  stockContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: radius.md,
    gap: spacing.md,
  },

  stockInfo: {
    flex: 1,
  },

  stockNumber: {
    fontSize: 21,
    fontWeight: 'bold',
    color: colors.primary,
  },

  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },

  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: radius.md,
    marginTop: spacing.md,
    gap: spacing.sm,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
  },

  backButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
    marginTop: spacing.md,
  },

  backButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.background,
  },

  stateTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginTop: spacing.md,
  },

  stateDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 22,
  },
});
