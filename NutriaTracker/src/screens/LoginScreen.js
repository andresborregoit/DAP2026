// Importamos React y el hook useState para manejar el estado local
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, Alert,
  Image, KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';

// Importamos nuestros componentes reutilizables
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

// Importamos la función de login de la base de datos
import { loginUser } from '../database/database';

// Componente principal de la pantalla de Login
// navigation → prop que nos da React Navigation para navegar entre pantallas
const LoginScreen = ({ navigation }) => {

  // Estado local para los campos del formulario
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Función que se ejecuta al presionar "Iniciar Sesión"
  const handleLogin = () => {
    // Validamos que los campos no estén vacíos
    if (!username.trim() || !password.trim()) {
      Alert.alert('Error', 'Por favor completá todos los campos');
      return;
    }

    // Consultamos la base de datos SQLite con las credenciales
    const user = loginUser(username, password);

    if (user) {
      // Si el usuario existe, navegamos al Home
      // replace reemplaza Login en el stack (no se puede volver)
      navigation.replace('Home', { username: user.username });
    } else {
      // Si no existe, mostramos error
      Alert.alert('Error', 'Usuario o contraseña incorrectos');
    }
  };

  return (
    // KeyboardAvoidingView evita que el teclado tape los inputs
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Logo/Emoji de la app */}
        <Text style={styles.logo}>🦦</Text>

        {/* Título principal */}
        <Text style={styles.title}>NutriaTracker</Text>
        <Text style={styles.subtitle}>Sistema de Relevamiento Ambiental</Text>

        {/* Input de nombre de usuario */}
        <CustomInput
          placeholder="Usuario"
          value={username}
          onChangeText={setUsername}
        />

        {/* Input de contraseña - secureTextEntry oculta el texto */}
        <CustomInput
          placeholder="Contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />

        {/* Botón principal de iniciar sesión */}
        <CustomButton
          title="Iniciar Sesión"
          onPress={handleLogin}
        />

        {/* Separador visual */}
        <View style={styles.separator} />

        {/* Botón para ir a registrarse */}
        <CustomButton
          title="Registrarse"
          onPress={() => navigation.navigate('Register')}
          color="#4a9e6b" // Verde más claro que el principal
        />

        {/* Botón para recuperar contraseña */}
        <CustomButton
          title="Olvidé mi contraseña"
          onPress={() => navigation.navigate('RecoverPassword')}
          color="#888" // Gris para menor jerarquía visual
        />

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

// Estilos de la pantalla
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8f5e9', // Fondo verde muy claro
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',  // Centra el contenido verticalmente
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  logo: {
    fontSize: 80,              // Emoji grande como logo
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2e7d52',          // Verde oscuro
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
    width: '100%',
    marginVertical: 10,        // Línea divisoria entre botones
  },
});

export default LoginScreen;