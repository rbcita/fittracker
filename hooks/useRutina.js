import { useEffect, useState } from 'react';
import { guardarRutina, leerRutina } from '../storage/rutinaStorage';

// Estado de la rutina + persistencia con AsyncStorage.
// Devuelve la lista y las funciones para agregar y borrar.
export default function useRutina() {
  const [ejercicios, setEjercicios] = useState([]);
  // Evita guardar la lista vacía inicial encima de la rutina guardada
  const [cargado, setCargado] = useState(false);

  // Al abrir la app: se recupera la rutina guardada
  useEffect(() => {
    async function cargar() {
      try {
        setEjercicios(await leerRutina());
      } catch (e) {
        // Si falla la lectura, la app sigue funcionando con la lista vacía
      } finally {
        setCargado(true);
      }
    }
    cargar();
  }, []);

  // Cada vez que cambia la lista (alta o baja), se guarda
  useEffect(() => {
    if (!cargado) return;
    guardarRutina(ejercicios).catch(() => {
      // Si falla el guardado, la lista sigue en pantalla igual
    });
  }, [ejercicios, cargado]);

  const agregar = (ejercicio) => setEjercicios([ejercicio, ...ejercicios]);
  const borrar = (id) => setEjercicios(ejercicios.filter((e) => e.id !== id));

  return { ejercicios, agregar, borrar };
}
