import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, Alert
} from 'react-native';

// useFocusEffect se ejecuta cada vez que la pantalla recibe el foco
// (útil para recargar datos al volver de editar)
import { useFocusEffect } from '@react-navigation/native';

// Importamos las funciones de lectura y eliminación
import { getAvistamientos, deleteAvistamiento } from '../database/database';

const ListScreen = ({ navigation }) => {

  // Estado que guarda el array de avistamientos
  const [avistamientos, setAvistamientos] = useState([]);

  // useFocusEffect recarga los datos cada vez que esta pantalla se muestra
  // useCallback evita que se ejecute infinitamente
  useFocusEffect(
    useCallback(() => {
      cargarAvistamientos();
    }, [])
  );

  // Función que carga todos los avistamientos desde SQLite
  const cargarAvistamientos = () => {
    const datos = getAvistamientos();
    setAvistamientos(datos); // Actualizamos el estado con los datos
  };

  // Función que maneja la eliminación de un avistamiento
  const handleDelete = (id) => {
    // Pedimos confirmación antes de eliminar
    Alert.alert(
      '⚠️ Eliminar Avistamiento',
      '¿Estás seguro que querés eliminar este registro?',
      [
        { text: 'Cancelar', style: 'cancel' }, // No hace nada
        {
          text: 'Eliminar',
          style: 'destructive', // Rojo en iOS
          onPress: () => {
            // Eliminamos de SQLite
            const success = deleteAvistamiento(id);
            if (success) {
              // Recargamos la lista después de eliminar
              cargarAvistamientos();
              Alert.alert('✅', 'Avistamiento eliminado');
            }
          }
        }
      ]
    );
  };

  // Función que navega al formulario pasando los datos para editar
  const handleEdit = (avistamiento) => {
    navigation.navigate('Form', { avistamiento }); // Pasamos el objeto completo
  };

  // Componente que renderiza cada item de la lista
  const renderItem = ({ item }) => (
    <View style={styles.card}>

      {/* Encabezado del card con ubicación y fecha */}
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>📍 {item.ubicacion}</Text>
        <Text style={styles.cardDate}>📅 {item.fecha}</Text>
      </View>

      {/* Datos del avistamiento */}
      <Text style={styles.cardInfo}>🦦 Cantidad: {item.cantidad}</Text>
      <Text style={styles.cardInfo}>🌊 Hábitat: {item.habitat}</Text>
      <Text style={styles.cardInfo}>🎭 Comportamiento: {item.comportamiento}</Text>
      <Text style={styles.cardInfo}>⚠️ Estado: {item.estado}</Text>

      {/* Botones de acción */}
      <View style={styles.actionButtons}>

        {/* Botón Editar */}
        <TouchableOpacity
          style={[styles.actionBtn, styles.editBtn]}
          onPress={() => handleEdit(item)}
        >
          <Text style={styles.actionBtnText}>✏️ Editar</Text>
        </TouchableOpacity>

        {/* Botón Eliminar */}
        <TouchableOpacity
          style={[styles.actionBtn, styles.deleteBtn]}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.actionBtnText}>🗑️ Eliminar</Text>
        </TouchableOpacity>

      </View>
    </View>
  );

  return (
    <View style={styles.container}>

      {/* Si no hay avistamientos, mostramos un mensaje */}
      {avistamientos.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🦦</Text>
          <Text style={styles.emptyText}>No hay avistamientos registrados</Text>
          <Text style={styles.emptySubtext}>¡Salí al campo y empezá a trackear!</Text>
        </View>
      ) : (
        // FlatList renderiza la lista de forma eficiente
        <FlatList
          data={avistamientos}                    // Array de datos
          keyExtractor={(item) => item.id.toString()} // Key única por item
          renderItem={renderItem}                  // Componente por item
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8f5e9',
  },
  listContent: {
    padding: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    // Sombra iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Sombra Android
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',         // Ubicación y fecha en la misma fila
    justifyContent: 'space-between',
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2e7d52',
    flex: 1,
  },
  cardDate: {
    fontSize: 13,
    color: '#888',
  },
  cardInfo: {
    fontSize: 13,
    color: '#555',
    marginBottom: 3,
  },
  actionButtons: {
    flexDirection: 'row',         // Botones lado a lado
    justifyContent: 'flex-end',
    marginTop: 12,
    gap: 8,
  },
  actionBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  editBtn: {
    backgroundColor: '#4a9e6b',   // Verde para editar
  },
  deleteBtn: {
    backgroundColor: '#c0392b',   // Rojo para eliminar
  },
  actionBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
  },
  emptySubtext: {
    fontSize: 13,
    color: '#999',
    marginTop: 5,
  },
});

export default ListScreen;