// Entry point de la aplicación
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

// Importamos el navegador principal
import AppNavigator from './navigation/AppNavigator';

// Importamos la función para inicializar la base de datos
import { initDatabase } from './database/database';

export default function App() {
  // Inicializamos la base de datos cuando la app monta
  useEffect(() => {
    initDatabase();
  }, []);

  return (
    <NavigationContainer>
      <AppNavigator />
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
