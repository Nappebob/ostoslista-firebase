import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore';

import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "xxx",
  authDomain: "xxxx",
  projectId: "xxxx",
  storageBucket: "xxxx",
  messagingSenderId: "xxxx,
  appId: "xxxx",
  measurementId: "xxx"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export const SHOPPING_ITEMS_COLLECTION = 'shoppingItems';

export {
  collection,
  addDoc,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
};
