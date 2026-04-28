import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// ─── Firebase Configuration ───
const firebaseConfig = {
  apiKey: "AIzaSyCtb0ptl9C2g42KRuXjqLXIaLZbpPxySj0",
  authDomain: "medsys-a2696.firebaseapp.com",
  projectId: "medsys-a2696",
  storageBucket: "medsys-a2696.firebasestorage.app",
  messagingSenderId: "421007387634",
  appId: "1:421007387634:web:89fc5f3fcc8419b9e9196b",
  measurementId: "G-P4QD8HJS50",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth instance & Google provider
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Force account selection every time
googleProvider.setCustomParameters({ prompt: 'select_account' });

export default app;
