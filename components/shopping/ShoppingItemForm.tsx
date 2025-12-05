import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

interface ShoppingItemFormProps {
  onAdd: (name: string, quantity: number) => void;
}

export const ShoppingItemForm: React.FC<ShoppingItemFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleAdd = () => {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const qtyNumber = quantity ? Number(quantity) : 1;
    onAdd(trimmedName, qtyNumber);
    setName('');
    setQuantity('');
  };

  return (
    <View style={styles.form}>
      <TextInput
        placeholder="Tuotteen nimi"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Määrä"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
        style={[styles.input, styles.inputSmall]}
      />
      <Button title="Lisää" onPress={handleAdd} />
    </View>
  );
};

const styles = StyleSheet.create({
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
});
