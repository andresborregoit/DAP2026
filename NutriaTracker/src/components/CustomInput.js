// Importamos React y los componentes necesarios de React Native
import React from 'react';
import { TextInput, StyleSheet, View } from 'react-native';

// Componente CustomInput reutilizable
// Props:
//   placeholder → texto de ayuda dentro del input
//   value       → valor actual del input
//   onChangeText→ función que se ejecuta al escribir
//   secureTextEntry → true para ocultar texto (contraseñas)
//   keyboardType → tipo de teclado ('default', 'numeric', 'email-address')
const CustomInput = ({ placeholder, value, onChangeText, secureTextEntry = false, keyboardType = 'default' }) => {
  return (
    // Contenedor del input
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}           // Texto de ayuda
        placeholderTextColor="#999"         // Color del placeholder
        value={value}                       // Valor controlado
        onChangeText={onChangeText}         // Función al cambiar texto
        secureTextEntry={secureTextEntry}   // Ocultar texto si es contraseña
        keyboardType={keyboardType}         // Tipo de teclado
        autoCapitalize="none"              // Sin mayúscula automática
      />
    </View>
  );
};

// Estilos del componente
const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 8, // Espacio arriba y abajo entre inputs
  },
  input: {
    backgroundColor: '#f0f8f0',  // Verde muy claro, temática naturaleza
    borderWidth: 1,
    borderColor: '#4a9e6b',      // Verde medio para el borde
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 15,
    color: '#333',
  },
});

export default CustomInput;