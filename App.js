import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider } from './src/context/AuthContext';
import { WishlistProvider } from './src/context/WishlistContext';
import RootNavigator from './src/navigation/RootNavigator';

// Titik masuk aplikasi. Semua "provider" (state global) dibungkus di sini.
export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <WishlistProvider>
          <StatusBar style="dark" />
          <RootNavigator />
        </WishlistProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
