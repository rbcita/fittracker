# FitTracker

App móvil para registrar una rutina de gimnasio y consultar un catálogo de ejercicios (React Native + Expo).Proyecto integrador del curso Desarrollo de Aplicaciones Móviles con React Native (CIT FPUNA–KOICA).
 

## Funcionalidades
- **Rutina:** formulario para cargar ejercicio, series, repeticiones y peso, con validación. Se pueden agregar y borrar ejercicios, y la rutina se conserva al cerrar la app.
- **Catálogo:** lista de ejercicios reales de la API pública [wger](https://wger.de), en español cuando hay traducción, con estados de carga y error (botón **REINTENTAR**).
- **Detalle:** categoría, músculos y descripción de cada ejercicio.
- **Lugar de entrenamiento:** registra la ubicación actual con el GPS (latitud, longitud y precisión) y la guarda.

## Avance por semana
- **Semana 3:** formulario controlado, validación con mensaje de error, alta y baja en una lista de estado.
- **Semana 4:** navegación con Stack, paso de parámetros (`id`) y estado compartido entre pantallas.
- **Semana 5:** consumo de la API wger con `fetch`, `FlatList`, estados de carga y error, y pantalla de detalle.
- **Semana 6:** persistencia con **AsyncStorage** (rutina y lugar de entrenamiento) y ubicación con **expo-location**: permiso pedido en contexto, permiso denegado y GPS desactivado.
- **Semana 7:** refactorización en carpetas con responsabilidades claras. `App.js` solo monta la navegación; las peticiones, constantes, almacenamiento y componentes reutilizables quedaron separados.

## Instalación y ejecución
```bash
git clone <https://github.com/rbcita/fittracker>
cd fittracker
npm install
npx expo start
```
Presioná `a` para abrir el emulador Android, o escaneá el QR con Expo Go.

Para probar la ubicación en el emulador: **Extended controls > Location**.

## Estructura del proyecto
```
fittracker/
├── App.js                     # punto de entrada: NavigationContainer + AppNavigator
├── navigation/
│   └── AppNavigator.js        # Stack con las 4 pantallas
├── screens/
│   ├── RutinaScreen.js        # formulario y lista de la rutina
│   ├── EjercicioListScreen.js # catálogo (API wger)
│   ├── EjercicioDetailScreen.js # detalle de un ejercicio
│   └── UbicacionScreen.js     # lugar de entrenamiento (GPS)
├── components/
│   ├── Boton.js               # botón reutilizable
│   ├── Cargando.js            # indicador de carga
│   ├── EstadoError.js         # mensaje de error + REINTENTAR
│   └── FilaEjercicio.js       # fila de la rutina
├── hooks/
│   └── useRutina.js           # estado de la rutina + AsyncStorage
├── services/
│   └── ejerciciosService.js   # peticiones a la API wger
├── storage/
│   └── rutinaStorage.js       # lectura y escritura con AsyncStorage
├── constants/
│   ├── api.js                 # URL base, idiomas y límite del catálogo
│   ├── colores.js             # colores de la app
│   └── storage.js             # claves de AsyncStorage
├── utils/
│   └── traducciones.js        # idioma, categorías en español y limpieza de HTML
└── assets/                    # íconos e imágenes
```

## Integrantes
- Rebecca Jazmin Caballero Ferreira
