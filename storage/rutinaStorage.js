import AsyncStorage from '@react-native-async-storage/async-storage';
import { CLAVE_RUTINA, CLAVE_UBICACION } from '../constants/storage';

// AsyncStorage guarda solo texto: JSON.stringify al guardar y JSON.parse al leer.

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
