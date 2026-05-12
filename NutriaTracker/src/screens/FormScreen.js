import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, Alert,
  ScrollView, KeyboardAvoidingView, Platform
} from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

// Importamos las funciones de inserción y actualización
import { insertAvistamiento, updateAvistamiento } from '../database/database';

const FormScreen = ({ navigation, route }) => {

  // Verificamos si nos pasaron datos para editar (viene de ListScreen)
  const editData = route.params?.avistamiento || null;

  // Estados para cada campo del formulario
  // Si editData existe, pre-cargamos los valores actuales
  const [ubicacion,      setUbicacion]      = useState(editData?.ubicacion      || '');
  const [fecha,          setFecha]          = useState(editData?.fecha          || '');
  const [cantidad,       setCantidad]       = useState(editData?.cantidad?.toString() || '');
  const [habitat,        setHabitat]        = useState(editData?.habitat        || '');
  const [comportamiento, setComportamiento] = useState(editData?.comportamiento || '');
  const [estado,         setEstado]         = useState(editData?.estado         || '');

  // useEffect para cambiar el título del header según si es nuevo o edición
  useEffect(() => {
    navigation.setOptions({
      title: editData ? '✏️ Editar Avistamiento' : '📋 Nuevo Avistamiento',
    });
  }, [editData]);

  // Función para guardar (insertar o actualizar)
  const handleSave = () => {

    // Validamos que todos los campos estén completos
    if (!ubicacion.trim() || !fecha.trim() || !cantidad.trim() ||
        !habitat.trim() || !comportamiento.trim() || !estado.trim()) {
      Alert.alert('Error', 'Por favor completá todos los campos');
      return;
    }

    // Validamos que cantidad sea un número válido
    const cantidadNum = parseInt(cantidad);
    if (isNaN(cantidadNum) || cantidadNum < 1) {
      Alert.alert('Error', 'La cantidad debe ser un número mayor a 0');
      return;
    }

    let success;

    if (editData) {
      // Si hay datos de edición, actualizamos el registro existente
      success = updateAvistamiento(
        editData.id,
        ubicacion, fecha, cantidadNum,
        habitat, comportamiento, estado
      );
    } else {
      // Si no, insertamos un nuevo avistamiento
      success = insertAvistamiento(
        ubicacion, fecha, cantidadNum,
        habitat, comportamiento, estado
      );
    }

    if (success) {
      Alert.alert(
        '✅ ¡Éxito!',
        editData ? 'Avistamiento actualizado' : 'Avistamiento registrado',
        [{ text: 'OK', onPress: () => navigation.goBack() }] // Volvemos a la pantalla anterior
      );
    } else {
      Alert.alert('Error', 'No se pudo guardar. Intentá de nuevo.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Título del formulario */}
        <Text style={styles.formTitle}>
          {editData ? '✏️ Editar Avistamiento' : '🦦 Nuevo Avistamiento'}
        </Text>

        {/* Campo: Ubicación */}
        <Text style={styles.label}>📍 Ubicación</Text>
        <CustomInput
          placeholder="Ej: Río Paraná - Entre Ríos"
          value={ubicacion}
          onChangeText={setUbicacion}
        />

        {/* Campo: Fecha */}
        <Text style={styles.label}>📅 Fecha</Text>
        <CustomInput
          placeholder="Ej: 06/05/2026"
          value={fecha}
          onChangeText={setFecha}
        />

        {/* Campo: Cantidad */}
        <Text style={styles.label}>🔢 Cantidad de nutrias</Text>
        <CustomInput
          placeholder="Ej: 3"
          value={cantidad}
          onChangeText={setCantidad}
          keyboardType="numeric"
        />

        {/* Campo: Hábitat */}
        <Text style={styles.label}>🌊 Hábitat</Text>
        <CustomInput
          placeholder="Ej: Ribera fluvial, laguna, arroyo"
          value={habitat}
          onChangeText={setHabitat}
        />

        {/* Campo: Comportamiento */}
        <Text style={styles.label}>🎭 Comportamiento observado</Text>
        <CustomInput
          placeholder="Ej: Alimentándose, jugando, descansando"
          value={comportamiento}
          onChangeText={setComportamiento}
        />

        {/* Campo: Estado de conservación */}
        <Text style={styles.label}>⚠️ Estado de conservación</Text>
        <CustomInput
          placeholder="Ej: Saludable, herida, cría"
          value={estado}
          onChangeText={setEstado}
        />

        {/* Botón guardar */}
        <CustomButton
          title={editData ? 'Actualizar Avistamiento' : 'Guardar Avistamiento'}
          onPress={handleSave}
        />

        {/* Botón cancelar */}
        <CustomButton
          title="Cancelar"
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
    padding: 25,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e7d52',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginTop: 5,
    marginBottom: 2,
  },
});

export default FormScreen;