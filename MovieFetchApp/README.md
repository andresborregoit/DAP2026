# 🎬 MovieFetchApp

Proyecto didáctico de React Native con Expo que consume la API de TMDB.

## ✅ ¿Qué hace?

- Pantalla principal con un botón **HACER FETCH**
- Al presionar: hace un `fetch()` nativo a la API de TMDB
- Dispara una **notificación local**: "¡HICISTE TERRIBLE FETCH!"
- Navega a una segunda pantalla con la **portada + info** de la película

## 📁 Estructura del proyecto

```
MovieFetchApp/
├── App.js                    ← Navegación raíz
├── src/
│   ├── constants.js          ← API Key y URLs base
│   └── screens/
│       ├── HomeScreen.js     ← Pantalla principal + fetch + notificación
│       └── MovieScreen.js    ← Pantalla de detalle de película
└── package.json
```

## 🚀 Setup paso a paso

### 1. Instalar dependencias

```bash
npm install
```

### 2. Obtener tu API Key de TMDB

1. Registrate en [https://www.themoviedb.org](https://www.themoviedb.org)
2. Andá a tu perfil → **Configuración** → **API**
3. Solicitá una API Key (uso personal/educativo)
4. Copiá la **API Key (v3 auth)**

### 3. Pegar la API Key

Abrí `src/constants.js` y reemplazá:

```js
export const API_KEY = 'REEMPLAZA_CON_TU_API_KEY';
```

### 4. Correr el proyecto

```bash
npx expo start
```

Escaneá el QR con la app **Expo Go** en tu celular.

## 🧠 Conceptos que se aplican

| Concepto | Dónde |
|---|---|
| `fetch()` nativo | `HomeScreen.js` |
| `async/await` | `HomeScreen.js` |
| React Navigation (Stack) | `App.js` |
| Pasar parámetros entre pantallas | `navigation.navigate('Movie', { pelicula })` |
| `route.params` para recibir datos | `MovieScreen.js` |
| Notificaciones locales con Expo | `HomeScreen.js` |
| `useState` para loading state | `HomeScreen.js` |
| `StyleSheet` de React Native | Todos los archivos |
