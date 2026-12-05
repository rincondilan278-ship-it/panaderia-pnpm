import {
  useMMKVString,
  useMMKVBoolean,
  useMMKVNumber,
} from 'react-native-mmkv';

import { storage } from '../storage/mmkv';

export type SortOrder =
  | 'name'
  | 'price-asc'
  | 'price-desc'
  | 'stock';

export type ItemsPerPage = 5 | 10 | 20;

export function usePreferences() {
  const [storedSortOrder, setStoredSortOrder] =
    useMMKVString('preferences.sortOrder', storage);

  const [storedCompactMode, setCompactMode] =
    useMMKVBoolean('preferences.compactMode', storage);

  const [storedItemsPerPage, setStoredItemsPerPage] =
    useMMKVNumber('preferences.itemsPerPage', storage);

  const sortOrder: SortOrder =
    storedSortOrder === 'price-asc' ||
    storedSortOrder === 'price-desc' ||
    storedSortOrder === 'stock'
      ? storedSortOrder
      : 'name';

  const compactMode = storedCompactMode ?? false;

  const itemsPerPage: ItemsPerPage =
    storedItemsPerPage === 5 ||
    storedItemsPerPage === 20
      ? storedItemsPerPage
      : 10;

  const setSortOrder = (value: SortOrder) => {
    setStoredSortOrder(value);
  };

  const setItemsPerPage = (value: ItemsPerPage) => {
    setStoredItemsPerPage(value);
  };

  return {
    sortOrder,
    setSortOrder,
    compactMode,
    setCompactMode,
    itemsPerPage,
    setItemsPerPage,
  };
}