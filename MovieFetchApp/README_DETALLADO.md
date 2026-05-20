# 🎬 Movie Fetch App - Documentación Completa

## 📖 Índice
1. [Descripción General](#descripción-general)
2. [Estructura del Proyecto](#estructura-del-proyecto)
3. [Flujo de Datos](#flujo-de-datos)
4. [Explicación de Archivos](#explicación-de-archivos)
5. [Cómo Funciona Paso a Paso](#cómo-funciona-paso-a-paso)
6. [Instalación y Configuración](#instalación-y-configuración)

---

## 📱 Descripción General

**Movie Fetch App** es una aplicación móvil desarrollada con **React Native** y **Expo** que permite al usuario:

1. **Buscar películas populares** desde la API de TMDB (The Movie Database)
2. **Ver detalles completos** de la película (portada, sinopsis, puntuación, etc.)
3. **Recibir notificaciones** cuando se descarga una película

La aplicación cuenta con **dos pantallas principales** conectadas por navegación:
- **HomeScreen**: Pantalla inicial con botón para buscar películas
- **MovieScreen**: Pantalla de detalle que muestra información completa de la película

---

## 📁 Estructura del Proyecto

```
MovieFetchApp/
├── App.js                          # Archivo principal - Configura la navegación
├── package.json                    # Dependencias del proyecto
├── app.json                        # Configuración de Expo
├── babel.config.js                 # Configuración de Babel
├── index.js                        # Punto de entrada
├── assets/                         # Carpeta para imágenes y recursos
└── src/
    ├── constants.js                # 🔑 Configuración API (URLs, claves)
    └── screens/
        ├── HomeScreen.js           # 🏠 Pantalla principal (botón fetch)
        └── MovieScreen.js          # 🎥 Pantalla de detalles de película
```

### ¿Qué archivo hace qué?

| Archivo | Propósito |
|---------|-----------|
| `App.js` | Configura la navegación entre pantallas |
| `src/constants.js` | Almacena credenciales y URLs de la API |
| `src/screens/HomeScreen.js` | Interfaz con botón para obtener películas |
| `src/screens/MovieScreen.js` | Muestra los detalles de la película |
| `package.json` | Define todas las librerías necesarias |

---

## 🔄 Flujo de Datos

```
┌─────────────────────────────────────────────────────────────────┐
│                     FLUJO GENERAL DE LA APP                     │
└─────────────────────────────────────────────────────────────────┘

1️⃣ INICIO
   ↓
   App.js inicia y carga HomeScreen
   ↓

2️⃣ USUARIO INTERACTÚA
   Usuario ve el botón "🚀 HACER FETCH" en HomeScreen
   Usuario toca el botón
   ↓

3️⃣ PETICIÓN A LA API
   HomeScreen hace una petición HTTP a TMDB
   URL: https://api.themoviedb.org/3/movie/popular?api_key=...
   ↓

4️⃣ RESPUESTA DE LA API
   TMDB devuelve un JSON con lista de películas populares
   HomeScreen toma la PRIMERA película de la lista
   ↓

5️⃣ NOTIFICACIÓN
   HomeScreen envía una notificación al usuario
   Mensaje: "¡HICISTE TERRIBLE FETCH! 🎬"
   ↓

6️⃣ NAVEGACIÓN
   HomeScreen navega a MovieScreen
   Pasa la película como parámetro
   ↓

7️⃣ VISUALIZACIÓN
   MovieScreen recibe la película
   Muestra: Portada, Título, Puntuación, Sinopsis, etc.
```

### 📊 Diagrama de Datos

```
┌──────────────┐
│  TMDB API    │
│  (Internet)  │
└──────┬───────┘
       │ JSON con películas
       ↓
┌──────────────────────────┐
│   HomeScreen             │
│ • Hace fetch             │
│ • Selecciona 1ª película │
│ • Envía notificación     │
│ • Navega a MovieScreen   │
└──────┬───────────────────┘
       │ Objeto película
       ↓
┌──────────────────────────┐
│   MovieScreen            │
│ • Recibe película        │
│ • Muestra detalles       │
│ • Renderiza UI           │
└──────────────────────────┘
```

---

## 🔍 Explicación de Archivos

### 1. `App.js` - El Corazón de la Navegación

```javascript
// Este archivo es el punto de entrada de toda la app
// Configura cómo se navega entre pantallas
```

**¿Qué hace?**
- Importa las librerías de navegación de React Navigation
- Define las dos pantallas disponibles: "Home" y "Movie"
- Configura el estilo del encabezado (header) con colores oscuros y rojo
- Establece que HomeScreen es la pantalla inicial

**Flujo:**
```
App.js inicia
    ↓
Crea un NavigationContainer
    ↓
Crea un Stack Navigator con 2 pantallas
    ↓
HomeScreen es la primera (initialRouteName)
    ↓
MovieScreen es la segunda (se accede mediante navigation.navigate)
```

---

### 2. `src/constants.js` - La Configuración

```javascript
export const API_KEY = 'c0afffc8a411a82405bb33d1ee8f943b';
export const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
```

**¿Para qué sirve?**
- **API_KEY**: Credencial para acceder a TMDB (como un "usuario y contraseña")
- **BASE_URL**: URL base de la API (`https://api.themoviedb.org/3`)
- **IMAGE_BASE_URL**: URL base para las imágenes (posters)

**¿Cómo se usa?**
```javascript
// En HomeScreen:
fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)

// En MovieScreen:
source={{ uri: `${IMAGE_BASE_URL}${pelicula.poster_path}` }}
```

---

### 3. `src/screens/HomeScreen.js` - La Pantalla Principal

#### 🏗️ Estructura

```javascript
// 1. Estados
const [loading, setLoading] = useState(false);

// 2. Funciones auxiliares
async function pedirPermiso() { ... }
async function enviarNotificacion() { ... }
async function fetchPelicula() { ... }

// 3. Render (lo que ve el usuario)
return (
  <View>
    <Text>Título</Text>
    <TouchableOpacity onPress={fetchPelicula}>
      <Text>HACER FETCH</Text>
    </TouchableOpacity>
  </View>
);
```

#### 📍 Las 3 Funciones Principales

##### A. `pedirPermiso()`
```javascript
async function pedirPermiso() {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}
```
**¿Qué hace?**
- Pide permiso al usuario para enviar notificaciones
- Devuelve `true` si el usuario da permiso, `false` si rechaza

**Flujo:**
```
pedirPermiso() es llamada
    ↓
Muestra un cuadro de diálogo al usuario: "¿Permitir notificaciones?"
    ↓
Usuario toca "Permitir" o "Rechazar"
    ↓
Devuelve true o false según la decisión
```

---

##### B. `enviarNotificacion()`
```javascript
async function enviarNotificacion() {
  const tienePermiso = await pedirPermiso();
  
  if (!tienePermiso) {
    Alert.alert('Sin permiso', '...');
    return;
  }
  
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '😍¡HICISTE TERRIBLE FETCH!😍',
      body: 'La película fue traída exitosamente desde TMDB 🎬',
    },
    trigger: null, // null = inmediatamente
  });
}
```

**¿Qué hace?**
- Verifica que el usuario haya dado permiso
- Si no lo dio, muestra una alerta y termina
- Si lo dio, dispara una notificación con el mensaje

**Flujo:**
```
enviarNotificacion() es llamada
    ↓
Llama a pedirPermiso()
    ↓
Si permiso = false → Muestra alerta y termina
Si permiso = true → Continúa
    ↓
Crea una notificación
    ↓
trigger: null → Se dispara INMEDIATAMENTE
    ↓
Usuario ve la notificación en pantalla
```

---

##### C. `fetchPelicula()` - LA FUNCIÓN PRINCIPAL
```javascript
async function fetchPelicula() {
  setLoading(true);  // Muestra spinner
  
  try {
    // 1. Hacer la petición
    const respuesta = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-AR&page=1`
    );
    
    // 2. Convertir a JSON
    const datos = await respuesta.json();
    
    // 3. Tomar la primera película
    const primeraPelicula = datos.results[0];
    
    // 4. Enviar notificación
    await enviarNotificacion();
    
    // 5. Navegar a MovieScreen
    navigation.navigate('Movie', { pelicula: primeraPelicula });
    
  } catch (error) {
    Alert.alert('Error', 'No se pudo obtener la película...');
  } finally {
    setLoading(false);  // Oculta spinner
  }
}
```

**Este es el flujo COMPLETO paso a paso:**

```
Usuario toca el botón "🚀 HACER FETCH"
    ↓
1️⃣ setLoading(true)
   └─ Muestra un spinner (círculo girando) en el botón
    ↓
2️⃣ fetch() - Conectar a TMDB
   └─ URL: https://api.themoviedb.org/3/movie/popular?api_key=...&language=es-AR
   └─ HTTP GET request
   └─ TMDB responde con JSON
    ↓
3️⃣ await respuesta.json()
   └─ Convierte el texto HTTP en un objeto JavaScript
   └─ Estructura: { results: [pelicula1, pelicula2, pelicula3, ...] }
    ↓
4️⃣ const primeraPelicula = datos.results[0]
   └─ Extrae solo la primera película del array
   └─ Estructura de película:
       {
         title: "Avatar",
         poster_path: "/rr7YCAR3C56KO2GIytWaVAVFw5S.jpg",
         vote_average: 7.3,
         vote_count: 12500,
         release_date: "2022-12-16",
         overview: "...",
         original_language: "en"
       }
    ↓
5️⃣ await enviarNotificacion()
   └─ Dispara la notificación al usuario
    ↓
6️⃣ navigation.navigate('Movie', { pelicula: primeraPelicula })
   └─ Navega a la pantalla MovieScreen
   └─ Pasa la película como parámetro llamado "pelicula"
    ↓
7️⃣ finally { setLoading(false) }
   └─ Ocurra lo que ocurra (éxito o error), oculta el spinner
```

#### 💾 El Estado `loading`

```javascript
const [loading, setLoading] = useState(false);
```

Este estado rastrea si actualmente se está haciendo una petición:
- `loading = false` → Todo tranquilo, botón habilitado
- `loading = true` → Esperando respuesta de la API, botón deshabilitado (con spinner)

---

### 4. `src/screens/MovieScreen.js` - La Pantalla de Detalles

```javascript
export default function MovieScreen({ route }) {
  // Recibe los parámetros de la navegación
  const { pelicula } = route.params;
  
  return (
    <ScrollView>
      {/* Muestra todos los detalles de la película */}
    </ScrollView>
  );
}
```

#### ¿Cómo recibe la película?

Cuando HomeScreen hace:
```javascript
navigation.navigate('Movie', { pelicula: primeraPelicula });
```

MovieScreen accede a ella así:
```javascript
const { pelicula } = route.params;
```

Entonces `pelicula` contiene el objeto completo con todos los datos.

#### ¿Qué se muestra?

```javascript
// 1. POSTER (Imagen)
<Image
  source={{ uri: `${IMAGE_BASE_URL}${pelicula.poster_path}` }}
/>
// Construye: https://image.tmdb.org/t/p/w500 + /rr7YCAR3C56KO2GIytWaVAVFw5S.jpg

// 2. TÍTULO
<Text>{pelicula.title}</Text>

// 3. PUNTUACIÓN
<Text>⭐ {pelicula.vote_average.toFixed(1)} / 10</Text>

// 4. VOTOS
<Text>🗳️ {pelicula.vote_count} votos</Text>

// 5. FECHA DE ESTRENO
<Text>{pelicula.release_date}</Text>

// 6. IDIOMA
<Text>{pelicula.original_language.toUpperCase()}</Text>

// 7. SINOPSIS
<Text>{pelicula.overview}</Text>
```

**Ejemplo de datos mostrados:**

| Campo | Valor | De dónde |
|-------|-------|---------|
| Título | "Avatar: The Way of Water" | `pelicula.title` |
| Puntuación | 7.3 / 10 | `pelicula.vote_average` |
| Votos | 12,500 | `pelicula.vote_count` |
| Estreno | 2022-12-16 | `pelicula.release_date` |
| Idioma | EN | `pelicula.original_language` |
| Sinopsis | "La historia continúa..." | `pelicula.overview` |

---

## 🔧 Cómo Funciona Paso a Paso

### ESCENARIO COMPLETO: Usuario usa la app

```
┌─ MOMENTO 1: APP INICIA ─────────────────────────────┐
│                                                      │
│ 1. Ejecutas: npm start                              │
│ 2. App.js se carga                                  │
│ 3. NavigationContainer inicia                       │
│ 4. HomeScreen aparece en pantalla                   │
│ 5. Usuario ve: Título + Subtítulo + Botón           │
│                                                      │
└──────────────────────────────────────────────────────┘
                         ↓
┌─ MOMENTO 2: USUARIO TOCA EL BOTÓN ─────────────────┐
│                                                      │
│ 1. onPress={fetchPelicula} se activa               │
│ 2. setLoading(true) → Botón muestra spinner        │
│ 3. Botón se deshabilita (disabled={loading})        │
│                                                      │
└──────────────────────────────────────────────────────┘
                         ↓
┌─ MOMENTO 3: PETICIÓN A TMDB ───────────────────────┐
│                                                      │
│ 1. fetch() se ejecuta                               │
│ 2. Va a internet → TMDB                             │
│ 3. TMDB busca películas populares                   │
│ 4. TMDB responde con JSON (lista de 20 películas)  │
│    Estructura:                                      │
│    {                                                │
│      results: [                                     │
│        { title: "Avatar", vote_average: 7.3 },     │
│        { title: "Top Gun", vote_average: 8.5 },    │
│        ...                                          │
│      ]                                              │
│    }                                                │
│                                                      │
└──────────────────────────────────────────────────────┘
                         ↓
┌─ MOMENTO 4: PROCESAR RESPUESTA ────────────────────┐
│                                                      │
│ 1. await respuesta.json() convierte el texto       │
│ 2. const datos = { results: [...] }                │
│ 3. const primeraPelicula = datos.results[0]        │
│    → Ahora primeraPelicula = { title: "Avatar", ...}│
│                                                      │
└──────────────────────────────────────────────────────┘
                         ↓
┌─ MOMENTO 5: ENVIAR NOTIFICACIÓN ──────────────────┐
│                                                      │
│ 1. await enviarNotificacion() se ejecuta           │
│ 2. Pide permiso: "¿Permitir notificaciones?"       │
│ 3. Si usuario dice "Sí":                            │
│    • Muestra notificación: "😍¡HICISTE TERRIBLE    │
│      FETCH!😍"                                      │
│    • Usuario ve la notificación en la pantalla     │
│ 4. Si usuario dice "No":                            │
│    • Muestra Alert: "Sin permiso..."               │
│    • Termina la función                             │
│                                                      │
└──────────────────────────────────────────────────────┘
                         ↓
┌─ MOMENTO 6: NAVEGAR A MOVIESCREEN ─────────────────┐
│                                                      │
│ 1. navigation.navigate('Movie', {                   │
│      pelicula: primeraPelicula                      │
│    })                                               │
│ 2. Se envía a MovieScreen el objeto película       │
│ 3. Pantalla cambia (animación de transición)       │
│ 4. HomeScreen se oculta, MovieScreen aparece       │
│                                                      │
└──────────────────────────────────────────────────────┘
                         ↓
┌─ MOMENTO 7: MOVIESCREEN RECIBE DATOS ──────────────┐
│                                                      │
│ 1. MovieScreen recibe los parámetros               │
│ 2. const { pelicula } = route.params              │
│ 3. Ahora tiene acceso a:                            │
│    • pelicula.title → "Avatar"                     │
│    • pelicula.poster_path → "/rr7..."             │
│    • pelicula.vote_average → 7.3                  │
│    • etc.                                          │
│                                                      │
└──────────────────────────────────────────────────────┘
                         ↓
┌─ MOMENTO 8: RENDERIZAR MOVIESCREEN ────────────────┐
│                                                      │
│ 1. ScrollView carga todo el contenido              │
│ 2. <Image> construye la URL completa:             │
│    https://image.tmdb.org/t/p/w500/rr7...         │
│ 3. Descarga la imagen del servidor de TMDB        │
│ 4. Muestra en pantalla:                             │
│    ┌──────────────────────────────────┐            │
│    │      [POSTER DE LA PELÍCULA]     │            │
│    │                                   │            │
│    │      Avatar: The Way of Water    │            │
│    │                                   │            │
│    │  ⭐ 7.3 / 10  🗳️ 12,500 votos   │            │
│    │                                   │            │
│    │  📅 2022-12-16                    │            │
│    │  🌐 EN                            │            │
│    │  📖 La historia continúa...      │            │
│    │                                   │            │
│    └──────────────────────────────────┘            │
│                                                      │
└──────────────────────────────────────────────────────┘
                         ↓
┌─ MOMENTO 9: USUARIO NAVEGA ATRÁS ──────────────────┐
│                                                      │
│ 1. Usuario toca el botón "Atrás" (< en header)    │
│ 2. navigation.goBack() se ejecuta                   │
│ 3. MovieScreen se cierra                            │
│ 4. Vuelve a HomeScreen                              │
│ 5. setLoading vuelve a false (spinner desaparece) │
│                                                      │
└──────────────────────────────────────────────────────┘
```

---

## 🛠️ Instalación y Configuración

### 1. Requisitos Previos
- Node.js instalado
- npm o yarn
- Expo CLI

### 2. Configurar API Key de TMDB

```
1. Ir a https://www.themoviedb.org/settings/api
2. Registrarse si no tienes cuenta
3. Copiar tu API Key
4. Ir a src/constants.js
5. Reemplazar el valor de API_KEY:
   
   export const API_KEY = 'TU_API_KEY_AQUI';
```

### 3. Instalar Dependencias

```bash
cd MovieFetchApp
npm install
```

### 4. Ejecutar la App

```bash
npm start
```

Luego selecciona:
- `i` para iOS
- `a` para Android
- `w` para web

---

## 📚 Resumen de Conceptos Clave

| Concepto | Explicación |
|----------|-------------|
| **Fetch API** | Función para hacer peticiones HTTP a servidores (en este caso TMDB) |
| **JSON** | Formato de datos para enviar información (películas, actores, etc.) |
| **Navigation** | Sistema para cambiar entre pantallas de la app |
| **Estado (State)** | Datos que pueden cambiar durante la ejecución (loading, película, etc.) |
| **Props** | Datos que pasa una pantalla a otra (la película) |
| **Async/Await** | Permite esperar que termine una tarea (como la conexión a internet) |
| **Notificaciones** | Mensajes que aparecen para notificar al usuario |

---

## 🎯 Conclusión

**Movie Fetch App** demuestra estos conceptos fundamentales:

✅ **Consumo de APIs externas** - Conectar a TMDB  
✅ **Navegación entre pantallas** - Pasar de HomeScreen a MovieScreen  
✅ **Paso de datos** - Enviar la película de una pantalla a otra  
✅ **Async/Await** - Esperar respuestas de internet  
✅ **Notificaciones** - Informar al usuario de eventos  
✅ **Manejo de estados** - loading para controlar el flujo  

Todo esto en una **app móvil simple pero funcional** con **React Native** y **Expo**.

---

**Creado por:** [Tu nombre]  
**Última actualización:** 19 de Mayo de 2026
