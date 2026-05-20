import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import * as Notifications from 'expo-notifications';

import { API_KEY, BASE_URL } from '../constants';

// ─── Configuración de notificaciones ───────────
// Le dice a Expo cómo mostrar la notif cuando la app está en primer plano
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function HomeScreen({ navigation }) {
  const [loading, setLoading] = useState(false);

  // ─── Pide permiso para notificaciones ──────────
  async function pedirPermiso() {
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  }

  // granted significa que el usuario dio permiso para recibir notificaciones :)

  // ─── Envía la notificación ─────────────────────
  async function enviarNotificacion() {
    const tienePermiso = await pedirPermiso();

    if (!tienePermiso) {
      Alert.alert('Sin permiso', 'No se pudo enviar la notificación.');
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: '😍¡HICISTE TERRIBLE FETCH!😍',
        body: 'La película fue traída exitosamente desde TMDB 🎬',
      },
      trigger: null, // null = se dispara inmediatamente
    });
  }

  // ─── Fetch principal ───────────────────────────
  async function fetchPelicula() {
    setLoading(true);

    try {
      // Llamada a la API con fetch nativo (sin axios)
      const respuesta = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-AR&page=1`
      );

      // Convertimos la respuesta a JSON
      const datos = await respuesta.json();

      // Tomamos la primera película de la lista
      const primeraPelicula = datos.results[0];

      // Disparamos la notificación
      await enviarNotificacion();

      // Navegamos a la pantalla de detalle pasando la película como parámetro
      navigation.navigate('Movie', { pelicula: primeraPelicula });
    } catch (error) {
      Alert.alert('Error', 'No se pudo obtener la película. Revisá tu API Key.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  // ─── Render ─────────────────────────────────────
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🎬 Movie Fetch App</Text>
      <Text style={styles.subtitulo}>
        Presioná el botón para traer{'\n'}una película popular de TMDB
      </Text>

      // el / es para hacer un salto de línea dentro del texto

      <TouchableOpacity
        style={styles.boton}
        onPress={fetchPelicula}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.botonTexto}>🚀 HACER FETCH</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

// el {loading ? ... : ...} es un operador ternario que
//  muestra un spinner si loading es true, 
// o el texto del botón si loading es false.

// ─── Estilos ────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: 24,
  },
  boton: {
    backgroundColor: '#e94560',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#e94560',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  botonTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
