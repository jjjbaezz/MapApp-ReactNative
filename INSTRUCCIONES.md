# 📍 Aplicación de Ubicación en Mapa - Tarea 8

Aplicación React Native con Expo que permite ingresar datos personales y coordenadas geográficas, para luego mostrarlas en un mapa interactivo.

## ✨ Funcionalidades

1. **Pantalla de Formulario**: 
   - Campos para ingresar nombre y apellido
   - Campos para ingresar latitud y longitud
   - Validación de datos
   - Ejemplos de coordenadas de ciudades famosas

2. **Pantalla de Mapa**:
   - Mapa interactivo que muestra un marcador en las coordenadas indicadas
   - Al hacer clic en el marcador, muestra:
     - Nombre y apellido
     - Ciudad/País de la ubicación
     - Coordenadas exactas
   - Panel de información inferior con todos los datos
   - Botón para volver al formulario

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js instalado
- Expo CLI
- Expo Go app en tu dispositivo móvil (opcional)

### Pasos para ejecutar:

1. **Instalar dependencias** (ya instaladas):
   ```bash
   cd "c:\Users\jjjba\Desktop\ITLA C7\movil\TAREA 8\Tarea8App"
   npm install
   ```

2. **Iniciar el proyecto**:
   ```bash
   npx expo start
   ```

3. **Ejecutar en dispositivo**:
   - Escanea el código QR con Expo Go (Android/iOS)
   - O presiona `a` para Android emulator
   - O presiona `i` para iOS simulator
   - O presiona `w` para web

## 🗺️ Configuración de Google Maps (Opcional para Android)

Para usar Google Maps en Android, necesitas una API key:

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un proyecto o selecciona uno existente
3. Habilita "Maps SDK for Android"
4. Crea una API Key
5. Abre `app.json` y reemplaza `TU_API_KEY_DE_GOOGLE_MAPS_AQUI` con tu API key

**Nota**: Para iOS y web, los mapas funcionan sin necesidad de API key.

## 📱 Uso de la Aplicación

1. **Inicia la app** y verás la pantalla de formulario
2. **Ingresa tus datos**:
   - Nombre: ej. "Juan"
   - Apellido: ej. "Pérez"
   - Latitud: ej. "18.4861" (Santo Domingo)
   - Longitud: ej. "-69.9312" (Santo Domingo)
3. **Presiona "Ver en Mapa →"**
4. **Visualiza el mapa** con tu marcador
5. **Toca el marcador** para ver la información completa
6. **Usa "← Volver"** para regresar al formulario

## 🌍 Ejemplos de Coordenadas

- **Santo Domingo, República Dominicana**: 18.4861, -69.9312
- **Nueva York, USA**: 40.7128, -74.0060
- **Madrid, España**: 40.4168, -3.7038
- **París, Francia**: 48.8566, 2.3522
- **Tokio, Japón**: 35.6762, 139.6503

## 📂 Estructura del Proyecto

```
Tarea8App/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx         # Pantalla de formulario (inicio)
│   │   ├── explore.tsx        # Pantalla de exploración
│   │   └── _layout.tsx        # Layout de tabs
│   ├── mapa.tsx               # Pantalla del mapa
│   └── _layout.tsx            # Layout principal
├── assets/                     # Imágenes y recursos
├── components/                 # Componentes reutilizables
├── app.json                    # Configuración de Expo
└── package.json                # Dependencias del proyecto
```

## 🛠️ Tecnologías Utilizadas

- **React Native**: Framework para apps móviles
- **Expo**: Plataforma de desarrollo
- **Expo Router**: Navegación basada en archivos
- **react-native-maps**: Componente de mapas
- **expo-location**: Geolocalización y geocodificación inversa
- **TypeScript**: Tipado estático

## 🎨 Características Técnicas

- ✅ Validación de formularios
- ✅ Geocodificación inversa (coordenadas → ciudad/país)
- ✅ Diseño responsive
- ✅ Manejo de permisos de ubicación
- ✅ Interfaz intuitiva y moderna
- ✅ Ejemplos de uso incluidos

## 📝 Notas

- Los rangos válidos son:
  - Latitud: -90 a 90
  - Longitud: -180 a 180
- La aplicación solicita permisos de ubicación para la geocodificación inversa
- En caso de error en la ubicación, se mostrará "Ubicación desconocida"

## 👨‍💻 Desarrollo

Creado con ❤️ usando React Native y Expo
