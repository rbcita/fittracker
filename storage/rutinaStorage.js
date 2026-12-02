import AsyncStorage from '@react-native-async-storage/async-storage';

// AsyncStorage guarda solo texto: JSON.stringify al guardar y JSON.parse al leer.
// Cada dato se identifica con una clave única.
const CLAVE_RUTINA = 'rutina';
const CLAVE_UBICACION = 'ubicacion';

// --- Rutina (lista de ejercicios) ---
export async function guardarRutina(ejercicios) {
  await AsyncStorage.setItem(CLAVE_RUTINA, JSON.stringify(ejercicios));
}

export async function leerRutina() {
  const json = await AsyncStorage.getItem(CLAVE_RUTINA);
  // getItem devuelve null si todavía no se guardó nada
  return json !== null ? JSON.parse(json) : [];
}

// --- Lugar de entrenamiento (última ubicación registrada) ---
export async function guardarUbicacion(ubicacion) {
  await AsyncStorage.setItem(CLAVE_UBICACION, JSON.stringify(ubicacion));
}

export async function leerUbicacion() {
  const json = await AsyncStorage.getItem(CLAVE_UBICACION);
  return json !== null ? JSON.parse(json) : null;
}

export async function borrarUbicacion() {
  await AsyncStorage.removeItem(CLAVE_UBICACION);
}
