import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import CustomButton from '../components/CustomButton';

// route nos da los parámetros que le pasamos al navegar (el username)
const HomeScreen = ({ navigation, route }) => {

  // Obtenemos el username que pasamos desde el Login
  const username = route.params?.username || 'Investigador';

  // Función para cerrar sesión
  const handleLogout = () => {
    // replace reemplaza la pantalla actual por Login (no se puede volver)
    navigation.replace('Login');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* Encabezado de bienvenida */}
      <View style={styles.header}>
        <Text style={styles.welcomeText}>¡Hola, {username}! 👋</Text>
        <Text style={styles.headerSubtitle}>¿Qué querés hacer hoy?</Text>
      </View>

      {/* Emoji decorativo */}
      <Text style={styles.bigEmoji}>🦦</Text>

      {/* Sección de opciones */}
      <View style={styles.buttonsContainer}>

        {/* Botón para ir al formulario de nuevo avistamiento */}
        <View style={styles.optionCard}>
          <Text style={styles.optionIcon}>📋</Text>
          <Text style={styles.optionTitle}>Registrar Avistamiento</Text>
          <Text style={styles.optionDesc}>Cargá un nuevo avistamiento de nutrias</Text>
          <CustomButton
            title="Nuevo Avistamiento"
            onPress={() => navigation.navigate('Form')}
          />
        </View>

        {/* Botón para ir a la lista de avistamientos */}
        <View style={styles.optionCard}>
          <Text style={styles.optionIcon}>📃</Text>
          <Text style={styles.optionTitle}>Ver Avistamientos</Text>
          <Text style={styles.optionDesc}>Consultá, editá o eliminá registros</Text>
          <CustomButton
            title="Ver Lista"
            onPress={() => navigation.navigate('List')}
            color="#4a9e6b"
          />
        </View>

      </View>

      {/* Botón de cerrar sesión al fondo */}
      <CustomButton
        title="Cerrar Sesión"
        onPress={handleLogout}
        color="#c0392b" // Rojo para acción destructiva
      />

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 25,
    paddingVertical: 30,
    alignItems: 'center',
  },
  header: {
    width: '100%',
    marginBottom: 10,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2e7d52',
  },
  headerSubtitle: {
    fontSize: 15,
    color: '#666',
    marginTop: 3,
  },
  bigEmoji: {
    fontSize: 70,        // Nutria decorativa grande en el centro
    marginVertical: 15,
  },
  buttonsContainer: {
    width: '100%',
    marginBottom: 20,
  },
  optionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
    // Sombra en iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Sombra en Android
    elevation: 3,
    alignItems: 'center',
  },
  optionIcon: {
    fontSize: 35,
    marginBottom: 8,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e7d52',
    marginBottom: 5,
  },
  optionDesc: {
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
    marginBottom: 10,
  },
});

export default HomeScreen;