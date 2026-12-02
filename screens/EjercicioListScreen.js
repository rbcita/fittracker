import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import Cargando from '../components/Cargando';
import EstadoError from '../components/EstadoError';
import { COLORES } from '../constants/colores';
import { obtenerEjercicios } from '../services/ejerciciosService';
import { elegirTraduccion, traducirCategoria } from '../utils/traducciones';

export default function EjercicioListScreen({ navigation }) {
  const [ejercicios, setEjercicios] = useState([]); // datos
  const [loading, setLoading] = useState(true); // cargando
  const [error, setError] = useState(''); // mensaje de error

  async function cargar() {
    setLoading(true);
    setError('');
    try {
      setEjercicios(await obtenerEjercicios());
    } catch (e) {
      setError(`No se pudo cargar: ${e.message}`);
    } finally {
      setLoading(false); // se ejecuta siempre, con éxito o con error
    }
  }

  // [] = se ejecuta una sola vez, al abrir la pantalla
  useEffect(() => {
    cargar();
  }, []);

  if (loading) return <Cargando texto="Cargando..." />;
  if (error) return <EstadoError mensaje={error} onReintentar={cargar} />;

  return (
    <FlatList
      data={ejercicios}
      keyExtractor={(item) => String(item.id)}
      ListEmptyComponent={<Text style={styles.vacio}>No hay ejercicios para mostrar.</Text>}
      renderItem={({ item }) => (
        // Se envía solo el id; el detalle hace su propia consulta
        <Pressable style={styles.fila} onPress={() => navigation.navigate('EjercicioDetail', { id: item.id })}>
          {/* El nombre está dentro de translations; español si existe, si no inglés */}
          <Text style={styles.nombre}>{elegirTraduccion(item.translations)?.name ?? 'Sin nombre'}</Text>
          <Text style={styles.categoria}>{traducirCategoria(item.category?.name)}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  fila: { padding: 16, backgroundColor: COLORES.fondo, borderBottomWidth: 1, borderBottomColor: COLORES.separador },
  nombre: { fontSize: 16, fontWeight: 'bold' },
  categoria: { color: COLORES.textoSecundario, marginTop: 2 },
  vacio: { textAlign: 'center', marginTop: 30, color: COLORES.textoSecundario },
});
