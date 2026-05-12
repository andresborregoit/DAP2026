// Importamos React y componentes de React Native
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

// Componente CustomButton reutilizable
// Props:
//   title   → texto que muestra el botón
//   onPress → función que se ejecuta al presionar
//   color   → color de fondo del botón (por defecto verde)
const CustomButton = ({ title, onPress, color = '#2e7d52' }) => {
  return (
    // TouchableOpacity da efecto de opacidad al presionar
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }]} // Aplicamos el color dinámico
      onPress={onPress}
      activeOpacity={0.8} // Nivel de transparencia al presionar
    >
      {/* Texto del botón */}
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

// Estilos del botón
const styles = StyleSheet.create({
  button: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',   // Centra el texto horizontalmente
    marginVertical: 8,      // Espacio entre botones
    elevation: 3,           // Sombra en Android
    shadowColor: '#000',    // Sombra en iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  text: {
    color: '#fff',       // Texto blanco
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CustomButton;