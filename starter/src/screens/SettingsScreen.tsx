import SecuritySettings from '../components/SecuritySettings';

import React from 'react';
import {
  View,
  Text,
  Switch,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import {
  usePreferences,
  type SortOrder,
  type ItemsPerPage,
} from '../hooks/usePreferences';

import { colors } from '../theme';

const sortOptions: { label: string; value: SortOrder }[] = [
  { label: 'Nombre (A-Z)', value: 'name' },
  { label: 'Menor precio', value: 'price-asc' },
  { label: 'Mayor precio', value: 'price-desc' },
  { label: 'Mayor stock', value: 'stock' },
];

const pageOptions: ItemsPerPage[] = [5, 10, 20];

export default function SettingsScreen() {
  const {
    sortOrder,
    setSortOrder,
    compactMode,
    setCompactMode,
    itemsPerPage,
    setItemsPerPage,
  } = usePreferences();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Configuración</Text>

      <Text style={styles.subtitle}>
        Personaliza el catálogo de tu panadería.
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Ordenar productos por
        </Text>

        {sortOptions.map((option) => (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{
              checked: sortOrder === option.value,
            }}
            onPress={() => setSortOrder(option.value)}
            style={[
              styles.option,
              sortOrder === option.value &&
                styles.selectedOption,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                sortOrder === option.value &&
                  styles.selectedText,
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.card}>
        <View style={styles.switchRow}>
          <View style={styles.switchInfo}>
            <Text style={styles.sectionTitle}>
              Modo compacto
            </Text>

            <Text style={styles.description}>
              Muestra menos información de cada producto.
            </Text>
          </View>

          <Switch
            accessibilityLabel="Modo compacto"
            value={compactMode}
            onValueChange={setCompactMode}
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Productos por página
        </Text>

        <View style={styles.pageRow}>
          {pageOptions.map((amount) => (
            <Pressable
              key={amount}
              accessibilityRole="radio"
              accessibilityState={{
                checked: itemsPerPage === amount,
              }}
              onPress={() => setItemsPerPage(amount)}
              style={[
                styles.pageButton,
                itemsPerPage === amount &&
                  styles.selectedOption,
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  itemsPerPage === amount &&
                    styles.selectedText,
                ]}
              >
                {amount}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <SecuritySettings />
      <Text style={styles.footer}>
        Las preferencias se guardan automáticamente.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: colors.background,
    flexGrow: 1,
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },
  subtitle: {
    fontSize: 14,
    color: '#75665D',
  },
  card: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    gap: 10,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.primary,
  },
  option: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5D5C9',
  },
  selectedOption: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  optionText: {
    fontSize: 15,
    color: '#45352B',
  },
  selectedText: {
    color: colors.surface,
    fontWeight: 'bold',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  switchInfo: {
    flex: 1,
  },
  description: {
    fontSize: 13,
    color: '#75665D',
    marginTop: 6,
  },
  pageRow: {
    flexDirection: 'row',
    gap: 10,
  },
  pageButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5D5C9',
    borderRadius: 8,
    alignItems: 'center',
  },
  footer: {
    fontSize: 13,
    textAlign: 'center',
    color: '#75665D',
  },
});


