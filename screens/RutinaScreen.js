import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import Boton from '../components/Boton';
import FilaEjercicio from '../components/FilaEjercicio';
import { COLORES } from '../constants/colores';

export default function RutinaScreen({ navigation, ejercicios, onAgregar, onBorrar }) {
  // Formulario controlado: un useState por campo
  const [nombre, setNombre] = useState('');
  const [series, setSeries] = useState('');
  const [reps, setReps] = useState('');
  const [peso, setPeso] = useState(''); // peso en kg
  const [error, setError] = useState(''); // mensaje de validación

  function agregar() {
    // Validación: trim() descarta campos vacíos o con solo espacios
    if (!nombre.trim() || !series.trim() || !reps.trim() || !peso.trim()) {
      setError('Completá todos los campos.');
      return;
    }
    if (Number(series) <= 0 || Number(reps) <= 0) {
      setError('Series y repeticiones deben ser mayores a 0.');
      return;
    }
    // El peso puede ser 0 (peso corporal) o con decimales; acepta coma o punto
    const pesoNumero = Number(peso.replace(',', '.'));
    if (isNaN(pesoNumero) || pesoNumero < 0) {
      setError('El peso debe ser un número válido (0 o más).');
      return;
    }
    setError('');
    onAgregar({ id: Date.now().toString(), nombre: nombre.trim(), series, reps, peso: pesoNumero });
    // Se limpia el formulario
    setNombre('');
    setSeries('');
    setReps('');
    setPeso('');
  }

  return (
    <View style={styles.container}>
      {/* value + onChangeText = componente controlado */}
      <TextInput style={styles.input} placeholder="Ejercicio" value={nombre} onChangeText={setNombre} />
      <TextInput style={styles.input} placeholder="Series" value={series} onChangeText={setSeries} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Repeticiones" value={reps} onChangeText={setReps} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Peso (kg)" value={peso} onChangeText={setPeso} keyboardType="decimal-pad" />

      {/* El error se muestra solo si existe */}
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <Boton titulo="Agregar ejercicio" onPress={agregar} />

      {/* Lista del estado: alta (arriba) y baja (botón Borrar) */}
      <FlatList
        data={ejercicios}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.vacio}>Todavía no agregaste ejercicios.</Text>}
        renderItem={({ item }) => <FilaEjercicio ejercicio={item} onBorrar={() => onBorrar(item.id)} />}
      />

      {/* Navegan a otras pantallas del Stack */}
      <Boton titulo="Ver catálogo de ejercicios" onPress={() => navigation.navigate('EjercicioList')} />
      <Boton titulo="Lugar de entrenamiento" onPress={() => navigation.navigate('Ubicacion')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: COLORES.fondo },
  input: { borderWidth: 1, borderColor: COLORES.borde, borderRadius: 8, padding: 10, marginBottom: 8 },
  error: { color: COLORES.peligro, marginBottom: 8 },
  vacio: { textAlign: 'center', color: COLORES.textoSecundario, marginTop: 16 },
});
