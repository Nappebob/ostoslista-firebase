import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { ShoppingItem } from '../../services/shoppingItems';

interface ShoppingItemRowProps {
  item: ShoppingItem;
  onDelete: (id: string) => void;
}

export const ShoppingItemRow: React.FC<ShoppingItemRowProps> = ({
  item,
  onDelete,
}) => {
  return (
    <View style={styles.itemRow}>
      <View style={{ flex: 1 }}>
        <Text
          style={[
            styles.itemName,
            item.purchased && styles.itemPurchased,
          ]}
        >
          {item.name}
        </Text>
        {item.quantity > 1 && (
          <Text style={styles.itemQuantity}>Määrä: {item.quantity}</Text>
        )}
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Poista" onPress={() => onDelete(item.id)} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    gap: 8,
  },
  buttonContainer: {
    minWidth: 70,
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
