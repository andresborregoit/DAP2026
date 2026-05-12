// Importamos React
import React from 'react';

// Importamos el creador de navegación tipo Stack (pantallas apiladas)
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importamos todas las pantallas de la app
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import RecoverPasswordScreen from '../screens/RecoverPasswordScreen';
import HomeScreen from '../screens/HomeScreen';
import FormScreen from '../screens/FormScreen';
import ListScreen from '../screens/ListScreen';

// Creamos la instancia del Stack Navigator
const Stack = createNativeStackNavigator();

// Componente principal del navegador
const AppNavigator = () => {
  return (
    // Stack.Navigator contiene todas las rutas
    // initialRouteName define con qué pantalla arranca la app
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        // Estilo global del header (navbar superior)
        headerStyle: {
          backgroundColor: '#2e7d52', // Verde oscuro - temática naturaleza
        },
        headerTintColor: '#fff',        // Color del texto y flecha de volver
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
        headerBackTitle: 'Volver',      // Texto del botón volver en iOS
      }}
    >
      {/* Pantalla de Login - sin header para que se vea limpia */}
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }} // Ocultamos el header en login
      />

      {/* Pantalla de Registro */}
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ title: '🦦 Crear Cuenta' }}
      />

      {/* Pantalla de Recuperar Contraseña */}
      <Stack.Screen
        name="RecoverPassword"
        component={RecoverPasswordScreen}
        options={{ title: '🔑 Recuperar Contraseña' }}
      />

      {/* Pantalla del Menú Principal */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: '🦦 NutriaTracker',
          headerLeft: () => null, // Quitamos el botón volver en Home (ya hizo login)
          gestureEnabled: false,  // Deshabilitamos el swipe para volver
        }}
      />

      {/* Pantalla del Formulario de carga/edición */}
      <Stack.Screen
        name="Form"
        component={FormScreen}
        options={{ title: '📋 Nuevo Avistamiento' }}
      />

      {/* Pantalla de Lista de avistamientos */}
      <Stack.Screen
        name="List"
        component={ListScreen}
        options={{ title: '📃 Avistamientos Registrados' }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;