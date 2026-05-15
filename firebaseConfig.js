import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
    apiKey: "AIzaSyC1UVW-4Zg2Cima_U6-UeYZzDdmpucoMkU",
    authDomain: "healthcareapp-dbd95.firebaseapp.com",
    projectId: "healthcareapp-dbd95",
    storageBucket: "healthcareapp-dbd95.firebasestorage.app",
    messagingSenderId: "691232254423",
    appId: "1:691232254423:web:5886188ad465acf1540392",
};

const app = initializeApp(firebaseConfig);

// 🔥 FIXED AUTH
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
});

export default app;