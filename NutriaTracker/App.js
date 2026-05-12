// Importamos React y el hook useEffect
import React, { useEffect } from 'react';

// NavigationContainer es el contenedor raíz de toda la navegación
import { NavigationContainer } from '@react-navigation/native';

// Importamos nuestro navegador con todas las rutas
import AppNavigator from './src/navigation/AppNavigator';

// Importamos la función que inicializa las tablas de SQLite
import { initDatabase } from './src/database/database';

export default function App() {

  // useEffect con array vacío [] se ejecuta UNA SOLA VEZ al montar el componente
  useEffect(() => {
    // Inicializamos la base de datos al arrancar la app
    // Esto crea las tablas si no existen
    initDatabase();
    console.log('✅ Base de datos inicializada');
  }, []);

  return (
    // NavigationContainer DEBE envolver todo el sistema de navegación
    <NavigationContainer>
      {/* AppNavigator contiene todas las pantallas y rutas */}
      <AppNavigator />
    </NavigationContainer>
  );
}