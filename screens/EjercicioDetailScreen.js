import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import Cargando from '../components/Cargando';
import EstadoError from '../components/EstadoError';
import { obtenerEjercicio } from '../services/ejerciciosService';
import { elegirTraduccion, quitarHtml, traducirCategoria } from '../utils/traducciones';

export default function EjercicioDetailScreen({ route }) {
  // route.params trae lo que envió la lista con navigate()
  const { id } = route.params;
  const [ejercicio, setEjercicio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function cargar() {
    setLoading(true);
    setError('');
    try {
      // Segunda consulta: un solo ejercicio por su id
      setEjercicio(await obtenerEjercicio(id));
    } catch (e) {
      setError(`No se pudo cargar: ${e.message}`);
    } finally {
      setLoading(false);
    }
  }

  // Se ejecuta al abrir la pantalla y si cambia id
  useEffect(() => {
    cargar();
  }, [id]);

  if (loading) return <Cargando />;
  if (error) return <EstadoError mensaje={error} onReintentar={cargar} />;

  const traduccion = elegirTraduccion(ejercicio.translations); // español, o inglés si no hay
  const musculos = ejercicio.muscles?.map((m) => m.name).join(', ');
  const descripcion = quitarHtml(traduccion?.description);

  return (
    <ScrollView contentContainerStyle={styles.contenido}>
      <Text style={styles.titulo}>{traduccion?.name ?? 'Sin nombre'}</Text>
      <Text>Categoría: {traducirCategoria(ejercicio.category?.name)}</Text>
      <Text>Músculos: {musculos || 'No indicado'}</Text>
      <Text style={styles.descripcion}>{descripcion || 'Sin descripción.'}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 20 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  descripcion: { marginTop: 12 },
});
