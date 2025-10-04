// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore, collection } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD2c2cUl3zoP68EGSXAG7FMlAQ0fxPQxuY",
  authDomain: "fir-chat-18a00.firebaseapp.com",
  projectId: "fir-chat-18a00",
  storageBucket: "fir-chat-18a00.appspot.com",
  messagingSenderId: "573555250573",
  appId: "1:573555250573:web:116258141856b7e86819c4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//Initialize cloud firestore and get a reference to the service
export const db = getFirestore(app)


//Keep data untill we refresh the app
export const auth = initializeAuth(app, {
    persistence : getReactNativePersistence(AsyncStorage)
})


export const usersRef = collection(db, 'users')
export const roomRef = collection(db, 'rooms')