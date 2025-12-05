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
  quantity: number;
  purchased: boolean;
  createdAt?: Timestamp | null;
};

export const subscribeToShoppingItems = (
  callback: (items: ShoppingItem[]) => void
): (() => void) => {
  const colRef = collection(db, SHOPPING_ITEMS_COLLECTION);
  const q = query(colRef, orderBy('createdAt', 'desc'));

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const nextItems: ShoppingItem[] = snapshot.docs.map((d) => {
      const data = d.data() as any;
      return {
        id: d.id,
        name: data.name ?? '',
        quantity: data.quantity ?? 1,
        purchased: data.purchased ?? false,
        createdAt: data.createdAt ?? null,
      };
    });
    callback(nextItems);
  });

  return unsubscribe;
};

export const addShoppingItem = async (name: string, quantity: number) => {
  const trimmedName = name.trim();
  if (!trimmedName) return;

  try {
    const colRef = collection(db, SHOPPING_ITEMS_COLLECTION);
    await addDoc(colRef, {
      name: trimmedName,
      quantity: quantity || 1,
      purchased: false,
      createdAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error adding item: ', error);
  }
};

export const deleteShoppingItem = async (id: string) => {
  try {
    const docRef = doc(db, SHOPPING_ITEMS_COLLECTION, id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting item: ', error);
  }
};