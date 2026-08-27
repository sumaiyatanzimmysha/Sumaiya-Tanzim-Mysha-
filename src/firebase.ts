import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  projectId: "tidy-elf-l1ttq",
  appId: "1:26657672530:web:c447d2bb148475cc6a7e8b",
  apiKey: "AIzaSyDkY--yBXhsecxoCYIPGH1oLWBSOdg8J9Q",
  authDomain: "tidy-elf-l1ttq.firebaseapp.com",
  storageBucket: "tidy-elf-l1ttq.firebasestorage.app",
  messagingSenderId: "26657672530",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "ai-studio-sumaiyatanzimmys-8b3a6922-8b9d-469c-b43a-fe29bd49961c");
export const auth = getAuth(app);
export const storage = getStorage(app);
