import React, { useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, FlatList, View } from 'react-native';
import {
  ShoppingItem,
  subscribeToShoppingItems,
  addShoppingItem,
  deleteShoppingItem,
} from '../services/shoppingItems';
import { ShoppingItemRow } from '../components/shopping/ShoppingItemRow';
import { ShoppingItemForm } from '../components/shopping/ShoppingItemForm';

export const ShoppingListScreen: React.FC = () => {
  const [items, setItems] = useState<ShoppingItem[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeToShoppingItems(setItems);
    return () => unsubscribe();
  }, []);

  const handleAdd = async (name: string, quantity: number) => {
    await addShoppingItem(name, quantity);
  };

  const handleDelete = async (id: string) => {
    await deleteShoppingItem(id);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Ostoslista</Text>

      <ShoppingItemForm onAdd={handleAdd} />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ShoppingItemRow item={item} onDelete={handleDelete} />
        )}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 16, textAlign: 'center' },
  listContent: { paddingBottom: 24 },
});