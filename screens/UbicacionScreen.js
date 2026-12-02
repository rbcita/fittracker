import { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';
import Boton from '../components/Boton';
import { COLORES } from '../constants/colores';
import { borrarUbicacion, guardarUbicacion, leerUbicacion } from '../storage/rutinaStorage';

export default function UbicacionScreen() {
  const [ubicacion, setUbicacion] = useState(null); // { latitude, longitude, accuracy, fecha }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [irAjustes, setIrAjustes] = useState(false); // permiso bloqueado: solo desde ajustes

  // Al abrir la pantalla se muestra el último lugar guardado (si hay)
  useEffect(() => {
    leerUbicacion()
      .then(setUbicacion)
      .catch(() => setError('No se pudo leer el lugar guardado.'));
  }, []);

  // El permiso se pide en contexto: cuando la persona toca el botón
  async function registrar() {
    setLoading(true);
    setError('');
    setIrAjustes(false);
    try {
      const { status, canAskAgain } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Sin permiso de ubicación no se puede registrar el lugar.');
        setIrAjustes(!canAskAgain);
        return;
      }

      const activado = await Location.hasServicesEnabledAsync();
      if (!activado) {
        setError('El GPS está desactivado. Activalo e intentá de nuevo.');
        return;
      }

      const posicion = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const { latitude, longitude, accuracy } = posicion.coords;
      const nueva = { latitude, longitude, accuracy, fecha: new Date().toISOString() };

      await guardarUbicacion(nueva); // persiste aunque se cierre la app
      setUbicacion(nueva);
    } catch (e) {
      setError(`No se pudo obtener la ubicación: ${e.message}`);
    } finally {
      setLoading(false);
    }
  }

  async function borrar() {
    try {
      await borrarUbicacion();
      setUbicacion(null);
    } catch (e) {
      setError('No se pudo borrar el lugar guardado.');
    }
  }

  function verEnMapa() {
    Linking.openURL(`https://www.google.com/maps?q=${ubicacion.latitude},${ubicacion.longitude}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.explicacion}>
        Registrá dónde entrenás. Usamos tu ubicación solo cuando tocás el botón.
      </Text>

      {ubicacion ? (
        <View style={styles.tarjeta}>
          <Text style={styles.subtitulo}>Último lugar guardado</Text>
          <Text>Latitud: {ubicacion.latitude.toFixed(5)}</Text>
          <Text>Longitud: {ubicacion.longitude.toFixed(5)}</Text>
          <Text>Precisión: ±{Math.round(ubicacion.accuracy)} m</Text>
          <Text style={styles.fecha}>Registrado: {new Date(ubicacion.fecha).toLocaleString()}</Text>
          <Pressable onPress={verEnMapa}>
            <Text style={styles.enlace}>Ver en el mapa</Text>
          </Pressable>
        </View>
      ) : (
        <Text style={styles.vacio}>Todavía no registraste un lugar.</Text>
      )}

      {error !== '' && <Text style={styles.error}>{error}</Text>}
      {irAjustes && (
        <Pressable onPress={() => Linking.openSettings()}>
          <Text style={styles.enlace}>Abrir ajustes para dar el permiso</Text>
        </Pressable>
      )}

      {loading ? (
        <ActivityIndicator size="large" style={styles.cargando} />
      ) : (
        <Boton titulo="Registrar ubicación actual" onPress={registrar} />
      )}

      {ubicacion && (
        <Boton titulo="Borrar lugar guardado" variante="peligro" onPress={borrar} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: COLORES.fondo },
  explicacion: { color: COLORES.textoSecundario, marginBottom: 16 },
  tarjeta: { padding: 16, backgroundColor: COLORES.fondoTarjeta, borderRadius: 8, marginBottom: 8 },
  subtitulo: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  fecha: { color: COLORES.textoSecundario, marginTop: 6 },
  enlace: { color: COLORES.primario, fontWeight: 'bold', marginTop: 8 },
  vacio: { textAlign: 'center', color: COLORES.textoSecundario, marginVertical: 16 },
  error: { color: COLORES.peligro, marginVertical: 8 },
  cargando: { marginVertical: 16 },
});
