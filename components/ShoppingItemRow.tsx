import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { ShoppingItem } from '../services/shoppingItems';

type Props = {
  item: ShoppingItem;
  onDelete: (id: string) => void;
};

export const ShoppingItemRow: React.FC<Props> = ({ item, onDelete }) => {
  return (
    <View style={styles.itemRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemQuantity}>Määrä: {item.quantity}</Text>
      </View>
      <Button title="Poista" onPress={() => onDelete(item.id)} />
    </View>
  );
};

const styles = StyleSheet.create({
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemName: {
    fontSize: 16,
    fontWeight: '500',
  },
  itemQuantity: {
    fontSize: 14,
    color: '#555',
  },
});