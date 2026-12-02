import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORES } from '../constants/colores';

// Una fila de la rutina: datos del ejercicio + botón Borrar
export default function FilaEjercicio({ ejercicio, onBorrar }) {
  const { nombre, series, reps, peso } = ejercicio;
  return (
    <View style={styles.fila}>
      <Text style={styles.texto}>{nombre}: {series} x {reps} - {peso} kg</Text>
      <Pressable onPress={onBorrar}>
        <Text style={styles.borrar}>Borrar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, backgroundColor: COLORES.fondoTarjeta, borderRadius: 8, marginBottom: 6 },
  texto: { flex: 1 },
  borrar: { color: COLORES.peligro, fontWeight: 'bold' },
});
