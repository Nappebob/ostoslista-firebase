import React, { useEffect, useState } from 'react';
import {
  Button,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  db,
  SHOPPING_ITEMS_COLLECTION,
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
} from '../firebase/config';

export type ShoppingItem = {
  id: string;
  name: string;
  quantity?: number;
  purchased: boolean;
  createdAt?: Timestamp | null;
};

export default function Index() {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [newName, setNewName] = useState('');
  const [newQuantity, setNewQuantity] = useState('');

  useEffect(() => {
    const colRef = collection(db, SHOPPING_ITEMS_COLLECTION);
    const q = query(colRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const nextItems: ShoppingItem[] = snapshot.docs.map((d) => {
        const data = d.data() as any;
        return {
          id: d.id,
          name: data.name ?? '',
          quantity: data.quantity,
          purchased: data.purchased ?? false,
          createdAt: data.createdAt ?? null,
        };
      });
      setItems(nextItems);
    });

    return () => unsubscribe();
  }, []);

  const handleAddItem = async () => {
    const trimmedName = newName.trim();
    if (!trimmedName) return;

    const qtyNumber = newQuantity ? Number(newQuantity) : undefined;

    try {
      const colRef = collection(db, SHOPPING_ITEMS_COLLECTION);
      await addDoc(colRef, {
        name: trimmedName,
        quantity: qtyNumber ?? 1,
        purchased: false,
        createdAt: Timestamp.now(),
      });

      setNewName('');
      setNewQuantity('');
    } catch (error) {
      console.error('Error adding item: ', error);
    }
  };

  const renderItem = ({ item }: { item: ShoppingItem }) => {
    return (
      <View style={styles.itemRow}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.itemName, item.purchased && styles.itemPurchased]}>
            {item.name}
          </Text>
          {item.quantity != null && (
            <Text style={styles.itemQuantity}>Määrä: {item.quantity}</Text>
          )}
        </View>
        {/* Poistonappi lisätään seuraavassa vaiheessa */}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Ostoslista</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="Tuotteen nimi"
          value={newName}
          onChangeText={setNewName}
          style={styles.input}
        />
        <TextInput
          placeholder="Määrä"
          value={newQuantity}
          onChangeText={setNewQuantity}
          keyboardType="numeric"
          style={[styles.input, styles.inputSmall]}
        />
        <Button title="Lisää" onPress={handleAddItem} />
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  form: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  inputSmall: {
    flex: 0.5,
  },
  listContent: {
    paddingBottom: 24,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemName: {
    fontSize: 16,
  },
  itemQuantity: {
    fontSize: 14,
    color: '#555',
  },
  itemPurchased: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
});
