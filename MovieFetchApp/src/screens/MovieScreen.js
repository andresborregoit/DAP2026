import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { IMAGE_BASE_URL } from '../constants';
// por que trae image_base_url? porque la api de TMDB
//  devuelve solo el path de la imagen, no la url completa.

export default function MovieScreen({ route }) {
  // Recibimos la película que pasamos desde HomeScreen
  const { pelicula } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      {/* ── Portada de la película ── */}
      <Image
        source={{ uri: `${IMAGE_BASE_URL}${pelicula.poster_path}` }}
        style={styles.poster}
        resizeMode="cover"
      />

      {/* ── Título ── */}
      <Text style={styles.titulo}>{pelicula.title}</Text>

      {/* ── Puntuación ── */}
      <View style={styles.filaBadges}>
        <View style={styles.badge}>
          <Text style={styles.badgeTexto}>
            ⭐ {pelicula.vote_average.toFixed(1)} / 10
          </Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeTexto}>
            🗳️ {pelicula.vote_count} votos
          </Text>
        </View>
      </View>

      {/* ── Fecha de estreno ── */}
      <Text style={styles.etiqueta}>📅 Fecha de estreno</Text>
      <Text style={styles.valor}>{pelicula.release_date}</Text>

      {/* ── Idioma original ── */}
      <Text style={styles.etiqueta}>🌐 Idioma original</Text>
      <Text style={styles.valor}>{pelicula.original_language.toUpperCase()}</Text>

      {/* ── Sinopsis ── */}
      <Text style={styles.etiqueta}>📖 Sinopsis</Text>
      <Text style={styles.sinopsis}>
        {pelicula.overview || 'Sin sinopsis disponible en español.'}
      </Text>

    </ScrollView>
  );
}

// ─── Estilos ────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  poster: {
    width: 220,
    height: 330,
    borderRadius: 16,
    marginBottom: 20,
    // Sombra para que la portada resalte
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 10,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 16,
  },
  filaBadges: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  badge: {
    backgroundColor: '#e94560',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  badgeTexto: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  etiqueta: {
    color: '#e94560',
    fontWeight: 'bold',
    fontSize: 13,
    alignSelf: 'flex-start',
    marginTop: 12,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  valor: {
    color: '#ccc',
    fontSize: 15,
    alignSelf: 'flex-start',
  },
  sinopsis: {
    color: '#ccc',
    fontSize: 15,
    lineHeight: 24,
    alignSelf: 'flex-start',
    marginBottom: 32,
  },
});
