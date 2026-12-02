# FitTracker

App móvil de seguimiento de entrenamientos (React Native + Expo).
Proyecto integrador del curso Desarrollo de Aplicaciones Móviles con React Native (CIT FPUNA–KOICA).

## Qué incluye
- **Semana 3:** formulario controlado (ejercicio, series, repeticiones y peso), validación con mensaje de error, alta y baja de ejercicios en una lista de estado.
- **Semana 4:** navegación con Stack (3 pantallas en `screens/`), paso de parámetros (`id`) y estado compartido desde `App.js`.
- **Semana 5:** consumo de una API pública de ejercicios (wger) con `fetch`, `FlatList`, estados de carga y error con botón **REINTENTAR**, y pantalla de detalle.
- **Semana 6:** la rutina se guarda con **AsyncStorage** y se recupera al abrir la app. Pantalla **Lugar de entrenamiento**: pide permiso de ubicación en contexto, obtiene latitud, longitud y precisión con **expo-location**, y guarda el último lugar (también con AsyncStorage). Maneja permiso denegado y GPS desactivado.

## Estructura
- `App.js`: Stack Navigator y estado de la rutina (se carga y guarda con AsyncStorage)
- `storage/rutinaStorage.js`: lectura y escritura con AsyncStorage (rutina y lugar de entrenamiento)
- `screens/UbicacionScreen.js`: lugar de entrenamiento con GPS (expo-location)
- `screens/RutinaScreen.js`: formulario y lista de ejercicios
- `screens/EjercicioListScreen.js`: catálogo de ejercicios (API wger)
- `screens/EjercicioDetailScreen.js`: detalle de un ejercicio (API wger)
- `screens/traducciones.js`: español (o inglés si no hay traducción) y categorías traducidas

## Ejecutar
```bash
npm install
npx expo install --fix
npx expo start
```
Presioná `a` para abrir el emulador Android.
