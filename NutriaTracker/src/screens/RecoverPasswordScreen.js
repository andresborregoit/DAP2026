import React, { useState } from 'react';
import {
  View, Text, StyleSheet, Alert,
  KeyboardAvoidingView, Platform
} from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

// Importamos la función que busca usuario por email
import { getUserByEmail } from '../database/database';

const RecoverPasswordScreen = ({ navigation }) => {

  // Estado para el email ingresado
  const [email, setEmail] = useState('');

  // Función que maneja la recuperación
  const handleRecover = () => {

    // Validamos que el email no esté vacío
    if (!email.trim()) {
      Alert.alert('Error', 'Ingresá tu email');
      return;
    }

    // Validamos formato básico de email
    if (!email.includes('@')) {
      Alert.alert('Error', 'Ingresá un email válido');
      return;
    }

    // Buscamos el usuario por email en SQLite
    const user = getUserByEmail(email);

    if (user) {
      // Si existe, mostramos la contraseña (simulando recuperación)
      Alert.alert(
        '🔑 Contraseña encontrada',
        `Tu usuario es: ${user.username}\nTu contraseña es: ${user.password}`,
        [{ text: 'Volver al Login', onPress: () => navigation.goBack() }]
      );
    } else {
      // Si no existe el email, mostramos error
      Alert.alert('Error', 'No encontramos una cuenta con ese email');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>

        {/* Icono visual */}
        <Text style={styles.icon}>🔑</Text>

        {/* Título */}
        <Text style={styles.title}>Recuperar Contraseña</Text>

        {/* Descripción */}
        <Text style={styles.description}>
          Ingresá el email con el que te registraste y te mostraremos tu contraseña.
        </Text>

        {/* Input de email */}
        <CustomInput
          placeholder="Email registrado"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        {/* Botón de recuperar */}
        <CustomButton title="Recuperar Contraseña" onPress={handleRecover} />

        {/* Botón para volver */}
        <CustomButton
          title="Volver al Login"
          onPress={() => navigation.goBack()}
          color="#888"
        />

      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8f5e9',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  icon: {
    fontSize: 60,
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2e7d52',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 20,
  },
});

export default RecoverPasswordScreen;