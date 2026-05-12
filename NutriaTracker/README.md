# 🦦 NutriaTracker - Sistema de Relevamiento Ambiental

Una aplicación móvil desarrollada en **React Native con Expo** para registrar y gestionar avistamientos de nutrias. El sistema incluye autenticación de usuarios, almacenamiento local con SQLite y una interfaz intuitiva para cargar, consultar y editar datos de avistamientos.

---

## 📋 Tabla de Contenidos

- [Estructura del Proyecto](#estructura-del-proyecto)
- [Descripción de Carpetas](#descripción-de-carpetas)
- [Descripción de Archivos](#descripción-de-archivos)
- [Flujo de Datos](#flujo-de-datos)
- [Instalación y Uso](#instalación-y-uso)
- [Flujo de Pantallas](#flujo-de-pantallas)

---

## 🗂️ Estructura del Proyecto

```
NutriaTracker/
├── App.js                              # Punto de entrada principal
├── app.json                            # Configuración de Expo
├── index.js                            # Punto de entrada del bundle
├── package.json                        # Dependencias del proyecto
│
├── assets/                             # Recursos estáticos (imágenes, fuentes, etc.)
│
└── src/
    ├── index.js                        # Punto de entrada de la carpeta src
    │
    ├── components/                     # Componentes reutilizables
    │   ├── CustomButton.js             # Botón personalizado
    │   └── CustomInput.js              # Campo de input personalizado
    │
    ├── database/                       # Lógica de base de datos SQLite
    │   └── database.js                 # Todas las funciones de BD
    │
    ├── navigation/                     # Configuración de navegación
    │   └── AppNavigator.js             # Rutas y stack navigator
    │
    └── screens/                        # Pantallas de la aplicación
        ├── LoginScreen.js              # Pantalla de inicio de sesión
        ├── RegisterScreen.js           # Pantalla de registro
        ├── RecoverPasswordScreen.js    # Pantalla de recuperación de contraseña
        ├── HomeScreen.js               # Pantalla de menú principal
        ├── FormScreen.js               # Pantalla para crear/editar avistamientos
        └── ListScreen.js               # Pantalla para listar avistamientos
```

---

## 📁 Descripción de Carpetas

### 🎨 **`assets/`**
Contiene todos los recursos estáticos de la aplicación:
- **Imágenes**: logos, iconos, fondos
- **Fuentes**: tipos de letra personalizados
- **Videos/Música**: si se necesitan sonidos

> 💡 *En este proyecto los assets se usan principalmente a través de emojis (🦦, 📋, 📃, etc.)*

---

### 🧩 **`src/components/`**
Componentes reutilizables que se usan en múltiples pantallas.

#### Archivos:
- **`CustomButton.js`**: Botón personalizado con colores dinámicos
- **`CustomInput.js`**: Campo de entrada de texto reutilizable

> 📝 **Ventaja**: Si necesitas cambiar el estilo de todos los botones o inputs, solo modificas un archivo.

---

### 💾 **`src/database/`**
Gestiona toda la lógica de acceso a datos en SQLite.

#### Archivos:
- **`database.js`**: Contiene:
  - Inicialización de tablas
  - Operaciones de usuarios (registro, login, recuperar contraseña)
  - Operaciones de avistamientos (crear, leer, actualizar, eliminar)

---

### 🧭 **`src/navigation/`**
Define la estructura de navegación de la aplicación (qué pantallas existen y cómo moverse entre ellas).

#### Archivos:
- **`AppNavigator.js`**: 
  - Define todas las rutas de la app
  - Configura estilos del header global
  - Establece el orden de las pantallas

---

### 📱 **`src/screens/`**
Cada archivo es una pantalla completa de la aplicación.

#### Archivos:
- **`LoginScreen.js`**: Inicio de sesión
- **`RegisterScreen.js`**: Crear nueva cuenta
- **`RecoverPasswordScreen.js`**: Recuperar contraseña olvidada
- **`HomeScreen.js`**: Menú principal después del login
- **`FormScreen.js`**: Formulario para crear/editar avistamientos
- **`ListScreen.js`**: Lista de avistamientos guardados

---

## 📄 Descripción de Archivos

### 🚀 **App.js** (Punto de entrada principal)
```javascript
// ¿Qué hace?
- Importa el NavigationContainer (necesario para la navegación)
- Llama a initDatabase() una sola vez al iniciar la app
- Envuelve AppNavigator con NavigationContainer
```
**Responsabilidades:**
1. ✅ Inicializar la base de datos
2. ✅ Configurar el contenedor de navegación
3. ✅ Mostrar AppNavigator

---

### 🗄️ **package.json** (Dependencias)
Define todas las librerías que usa el proyecto:

| Dependencia | Versión | Propósito |
|---|---|---|
| `expo` | ~54.0.33 | Framework para React Native |
| `react` | 19.1.0 | Librería principal de React |
| `react-native` | 0.81.5 | Framework de desarrollo móvil |
| `@react-navigation/native` | ^7.2.2 | Navegación base |
| `@react-navigation/native-stack` | ^7.14.12 | Navegación tipo Stack |
| `expo-sqlite` | ~16.0.10 | Base de datos local SQLite |
| `expo-status-bar` | ~3.0.9 | Barra de estado personalizable |

---

### 🧭 **src/navigation/AppNavigator.js**
Define el flujo de navegación:

```
Login (sin header)
  ├→ Register
  ├→ RecoverPassword
  └→ Home (sin botón volver)
      ├→ Form (crear/editar)
      └→ List (ver todos)
```

**Puntos importantes:**
- `initialRouteName="Login"` → La app siempre arranca en Login
- `headerShown: false` en Login → Pantalla limpia sin barra superior
- `headerLeft: () => null` en Home → No puedes volver atrás sin cerrar sesión
- Stack.Navigator usa animación de apilamiento (swipe para volver)

---

### 💾 **src/database/database.js**
Corazón del almacenamiento de datos. Contiene:

#### Tablas SQLite:

**Tabla `usuarios`**
```sql
CREATE TABLE usuarios (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,  -- ID único
  username     TEXT NOT NULL UNIQUE,               -- Nombre de usuario único
  password     TEXT NOT NULL,                      -- Contraseña
  email        TEXT NOT NULL                       -- Email
);
```

**Tabla `avistamientos`**
```sql
CREATE TABLE avistamientos (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  ubicacion      TEXT NOT NULL,         -- Lugar del avistamiento
  fecha          TEXT NOT NULL,         -- Fecha del registro
  cantidad       INTEGER NOT NULL,      -- Cuántas nutrias se vieron
  habitat        TEXT NOT NULL,         -- Tipo de hábitat
  comportamiento TEXT NOT NULL,         -- Comportamiento observado
  estado         TEXT NOT NULL          -- Estado del animal
);
```

#### Funciones principales:

| Función | Parámetros | Retorna | Propósito |
|---|---|---|---|
| `initDatabase()` | - | void | Crea las tablas la primera vez |
| `registerUser()` | username, password, email | boolean | Registra nuevo usuario |
| `loginUser()` | username, password | user \| null | Valida credenciales |
| `insertAvistamiento()` | ubicación, fecha, cantidad, habitat, comportamiento, estado | boolean | Crea nuevo avistamiento |
| `getAllAvistamientos()` | - | array | Obtiene todos los avistamientos |
| `updateAvistamiento()` | id, ...campos | boolean | Actualiza un avistamiento |
| `deleteAvistamiento()` | id | boolean | Elimina un avistamiento |

---

### 🧩 **src/components/CustomButton.js**
Botón reutilizable para toda la app.

**Props:**
- `title` (string): Texto del botón
- `onPress` (function): Función que se ejecuta al presionar
- `color` (string, opcional): Color de fondo (default: verde)

**Uso:**
```javascript
<CustomButton 
  title="Enviar"
  onPress={() => handleSave()}
  color="#2e7d52"
/>
```

---

### 🧩 **src/components/CustomInput.js**
Campo de entrada personalizado.

**Props:**
- `placeholder` (string): Texto de ayuda
- `value` (string): Valor actual
- `onChangeText` (function): Se ejecuta al escribir
- `secureTextEntry` (boolean, opcional): Ocultar texto (para contraseñas)
- `keyboardType` (string, opcional): Tipo de teclado

**Uso:**
```javascript
<CustomInput 
  placeholder="Usuario"
  value={username}
  onChangeText={setUsername}
/>
```

---

### 📱 **src/screens/LoginScreen.js**
Primera pantalla de la app.

**Flujo:**
1. Usuario ingresa username y password
2. Al presionar "Iniciar Sesión":
   - ✅ Valida que los campos no estén vacíos
   - ✅ Llama `loginUser()` en la BD
   - ✅ Si exite el usuario → Navega a `HomeScreen` con el username
   - ❌ Si no existe → Muestra error

**Botones disponibles:**
- "Iniciar Sesión" → Va a HomeScreen
- "Registrarse" → Va a RegisterScreen
- "Olvidé mi contraseña" → Va a RecoverPasswordScreen

---

### 📱 **src/screens/RegisterScreen.js**
Pantalla para crear nueva cuenta.

**Flujo:**
1. Usuario ingresa username, email y password
2. Al presionar "Crear Cuenta":
   - ✅ Valida campos no vacíos
   - ✅ Llama `registerUser()` en la BD
   - ✅ Si se registra → Vuelve a LoginScreen
   - ❌ Si username ya existe → Muestra error

---

### 📱 **src/screens/RecoverPasswordScreen.js**
Pantalla para recuperar contraseña.

**Flujo:**
1. Usuario ingresa username
2. Al presionar "Recuperar":
   - ✅ Busca el usuario en la BD
   - ✅ Muestra el email asociado
   - ✅ En la vuelve a LoginScreen

---

### 📱 **src/screens/HomeScreen.js**
Menú principal después de hacer login.

**Información mostrada:**
- Saludo personalizado con el nombre del usuario
- Emoji decorativo de nutria 🦦

**Opciones disponibles:**
1. **Registrar Avistamiento** → Navega a `FormScreen` (crear nuevo)
2. **Ver Lista** → Navega a `ListScreen` (ver/editar/eliminar)
3. **Cerrar Sesión** → Vuelve a `LoginScreen`

---

### 📱 **src/screens/FormScreen.js**
Formulario para crear o editar avistamientos.

**Campos:**
- Ubicación (texto)
- Fecha (texto)
- Cantidad (número)
- Hábitat (texto)
- Comportamiento (texto)
- Estado (texto)

**Modos:**
- **Crear**: Los campos están vacíos, al guardar llama `insertAvistamiento()`
- **Editar**: Los campos están pre-cargados con datos, al guardar llama `updateAvistamiento()`

**Flujo:**
1. Si viene de `HomeScreen` → Modo crear (campos vacíos)
2. Si viene de `ListScreen` con datos → Modo editar (campos llenos)
3. Al presionar "Guardar":
   - ✅ Valida todos los campos
   - ✅ Valida que cantidad sea número > 0
   - ✅ Guarda en la BD
   - ✅ Vuelve a la pantalla anterior

---

### 📱 **src/screens/ListScreen.js**
Lista todos los avistamientos guardados.

**Funcionalidades:**
- Muestra cada avistamiento en una tarjeta
- Botón "Editar" → Navega a `FormScreen` pasando los datos
- Botón "Eliminar" → Llama `deleteAvistamiento()` y refresca la lista

**Flujo:**
1. Al cargar, obtiene todos los avistamientos con `getAllAvistamientos()`
2. Los muestra en una lista desplazable
3. Usuario puede editar o eliminar cada uno

---

## 🔄 Flujo de Datos

### **1️⃣ Inicio de Sesión**

```
LoginScreen
    ↓
Usuario ingresa credenciales
    ↓
loginUser(username, password)  ← BD SQLite
    ↓
¿Usuario existe y contraseña correcta?
    ├─ SÍ → navigation.replace('Home', { username })
    └─ NO  → Alert.alert('Error')
    ↓
HomeScreen recibe username en route.params
    ↓
Muestra: "¡Hola, {username}!"
```

---

### **2️⃣ Registro de Nuevo Avistamiento**

```
HomeScreen
    ↓ (usuario presiona "Nuevo Avistamiento")
    ↓
FormScreen (sin datos previos)
    ↓
Usuario completa el formulario
    ↓
handleSave() valida y llama:
insertAvistamiento(ubicacion, fecha, cantidad, habitat, comportamiento, estado)
    ↓
Datos se insertan en BD (tabla avistamientos)
    ↓
Alert.alert('✅ ¡Éxito! Avistamiento registrado')
    ↓
navigation.goBack() → Vuelve a HomeScreen
```

---

### **3️⃣ Ver y Editar Avistamientos**

```
HomeScreen
    ↓ (usuario presiona "Ver Lista")
    ↓
ListScreen carga con:
getAllAvistamientos() ← BD SQLite
    ↓
Muestra lista de todos los avistamientos
    ↓
Usuario presiona "Editar" en una tarjeta
    ↓
navigation.navigate('Form', { avistamiento: datosCampo })
    ↓
FormScreen recibe datos en route.params
    ↓
Pre-carga todos los campos con los datos existentes
    ↓
Usuario modifica lo que quiere
    ↓
handleSave() llama:
updateAvistamiento(id, ...campos)
    ↓
BD actualiza el registro
    ↓
Vuelve a ListScreen
```

---

### **4️⃣ Eliminar Avistamiento**

```
ListScreen
    ↓ (usuario presiona "Eliminar")
    ↓
deleteAvistamiento(id) ← BD SQLite
    ↓
Registro se elimina de la tabla
    ↓
Refresca la lista:
getAllAvistamientos()
    ↓
Lista se actualiza sin el registro eliminado
```

---

### **5️⃣ Cierre de Sesión**

```
HomeScreen
    ↓ (usuario presiona "Cerrar Sesión")
    ↓
handleLogout()
    ↓
navigation.replace('Login')
    ↓
Limpia la sesión (no se puede volver con gesto de swipe)
    ↓
Vuelve a LoginScreen limpio
```

---

## 📊 Diagrama General de Flujo

```
┌─────────────────────────────────────────────────────────────┐
│                    APP.js                                   │
│            (Inicializa BD y Navegación)                     │
└──────────────────┬──────────────────────────────────────────┘
                   ↓
┌──────────────────────────────────────────────────────────────┐
│                  NavigationContainer                         │
└──────────────────┬──────────────────────────────────────────┘
                   ↓
┌──────────────────────────────────────────────────────────────┐
│                  AppNavigator.js                             │
│   (Define rutas y estructura de navegación)                  │
└──────┬─────────────────────────────────────┬────────────────┘
       ↓                                      ↓
    ┌─────────────┐              ┌────────────────────┐
    │  Autenticación  │           │   Contenido        │
    ├─────────────┤           ├────────────────────┤
    │ LoginScreen │           │ HomeScreen         │
    │ RegisterScreen │        │ ├─ FormScreen  │
    │ RecoverPasswordScreen │  │ └─ ListScreen  │
    └─────────────┘           └────────────────────┘
         ↓                             ↓
    ┌─────────────────────────────────────────┐
    │      src/database/database.js           │
    │    (SQLite: usuarios, avistamientos)    │
    └─────────────────────────────────────────┘
```

---

## 🎨 Paleta de Colores

| Uso | Color | Código |
|---|---|---|
| Principal (Verde oscuro) | 🟢 | `#2e7d52` |
| Verde claro (Alternativo) | 🟢 | `#4a9e6b` |
| Fondo claro | 🟢 | `#e8f5e9` |
| Inputs | 🟢 | `#f0f8f0` |
| Texto general | ⚫ | `#333` |
| Gris | ⚪ | `#888` |
| Rojo (Destructivo) | 🔴 | `#c0392b` |

---

## 🚀 Instalación y Uso

### **Requisitos previos:**
- Node.js y npm instalados
- Expo CLI instalado (`npm install -g expo-cli`)
- Expo Go app en tu teléfono

### **Instalación:**
```bash
# Navega a la carpeta del proyecto
cd NutriaTracker

# Instala las dependencias
npm install

# Inicia el proyecto
npm start
```

### **Ejecutar en diferentes plataformas:**
```bash
npm run android    # Android
npm run ios        # iOS
npm run web        # Web
```

---

## 🔐 Seguridad

⚠️ **Nota importante:** Las contraseñas en este proyecto se almacenan en texto plano. **Para producción:**
- Usar bcrypt o similar para hashear contraseñas
- Implementar tokens JWT para sesiones
- Usar variables de entorno para configuración sensible

---

## 📝 Notas Técnicas

### **Estado local (useState)**
Cada pantalla que necesita campos de entrada usa `useState` para mantener los valores:
```javascript
const [username, setUsername] = useState('');
```

### **Efectos secundarios (useEffect)**
Se usan para acciones que ocurren una sola vez al montar:
```javascript
useEffect(() => {
  initDatabase();  // Se ejecuta UNA SOLA VEZ
}, []);  // Array vacío = no vuelve a ejecutarse
```

### **Navegación (navigation prop)**
Cada pantalla recibe la prop `navigation` que permite:
- `navigate()` - Ir a una pantalla
- `replace()` - Reemplazar la pantalla actual
- `goBack()` - Volver a la anterior

### **Parámetros entre pantallas (route prop)**
Se usan para pasar datos entre pantallas:
```javascript
// En FormScreen
const editData = route.params?.avistamiento || null;
```

---

## 🐛 Troubleshooting

| Problema | Solución |
|---|---|
| No ve cambios | Guarda, recarga en Expo (`r` en terminal) |
| Error de BD | Elimina la BD: `expo-sqlite` se reiniciará |
| Teclado tapa inputs | Ya está manejado con `KeyboardAvoidingView` |
| No puedes volver atrás | Es intencional: usa los botones de navegación |

---

## 📞 Contacto y Soporte

Desarrollado como parte de DAP2026

---

**Última actualización:** Mayo 12, 2026
**Versión:** 1.0.0
