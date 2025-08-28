import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAKDjjq1JDwNM7ZH97YUGS0F4_qwzjfLw0',
  authDomain: 'woo-storefront.firebaseapp.com',
  projectId: 'woo-storefront',
  storageBucket: 'woo-storefront.appspot.com',
  messagingSenderId: '463533291185',
  appId: '1:463533291185:web:f28e45e4eee3743fd41490',
  measurementId: 'G-GEL8JD29R5',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };