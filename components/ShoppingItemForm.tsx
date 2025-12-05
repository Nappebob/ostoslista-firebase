import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

type Props = {
  onAdd: (name: string, quantity: number) => Promise<void> | void;
};

export const ShoppingItemForm: React.FC<Props> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleSubmit = async () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const qty = quantity ? Number(quantity) : 1;
    await onAdd(trimmed, qty);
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
      <Button title="Lisää" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    columnGap: 8,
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