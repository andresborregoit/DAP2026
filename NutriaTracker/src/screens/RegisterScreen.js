import React, { useState } from 'react';
import {
  View, Text, StyleSheet, Alert,
  KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

// Importamos la función de registro de la base de datos
import { registerUser } from '../database/database';

const RegisterScreen = ({ navigation }) => {

  // Estado para cada campo del formulario de registro
  const [username, setUsername] = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Función que maneja el registro del usuario
  const handleRegister = () => {

    // Validamos que ningún campo esté vacío
    if (!username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert('Error', 'Completá todos los campos');
      return;
    }

    // Validamos que el email tenga formato básico
    if (!email.includes('@')) {
      Alert.alert('Error', 'Ingresá un email válido');
      return;
    }

    // Validamos que las contraseñas coincidan
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden');
      return;
    }

    // Validamos longitud mínima de contraseña
    if (password.length < 4) {
      Alert.alert('Error', 'La contraseña debe tener al menos 4 caracteres');
      return;
    }

    // Intentamos registrar el usuario en SQLite
    const success = registerUser(username, password, email);

    if (success) {
      // Si fue exitoso, mostramos mensaje y volvemos al login
      Alert.alert(
        '¡Registro exitoso! 🦦',
        'Tu cuenta fue creada correctamente',
        [{ text: 'Iniciar Sesión', onPress: () => navigation.goBack() }]
      );
    } else {
      // Si falló, probablemente el usuario ya existe
      Alert.alert('Error', 'Ese nombre de usuario ya está en uso');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Título de la pantalla */}
        <Text style={styles.title}>🦦 Crear Cuenta</Text>
        <Text style={styles.subtitle}>Registrate para empezar a trackear nutrias</Text>

        {/* Campo de nombre de usuario */}
        <CustomInput
          placeholder="Nombre de usuario"
          value={username}
          onChangeText={setUsername}
        />

        {/* Campo de email */}
        <CustomInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        {/* Campo de contraseña */}
        <CustomInput
          placeholder="Contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
        />

        {/* Campo de confirmación de contraseña */}
        <CustomInput
          placeholder="Confirmar contraseña"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={true}
        />

        {/* Botón de registrarse */}
        <CustomButton title="Crear Cuenta" onPress={handleRegister} />

        {/* Botón para volver al login */}
        <CustomButton
          title="Ya tengo cuenta"
          onPress={() => navigation.goBack()}
          color="#888"
        />

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8f5e9',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2e7d52',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 25,
    textAlign: 'center',
  },
});

export default RegisterScreen;