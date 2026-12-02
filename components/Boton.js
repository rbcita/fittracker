import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORES } from '../constants/colores';

// Botón reutilizable. variante: 'primario' (azul) o 'peligro' (rojo)
export default function Boton({ titulo, onPress, variante = 'primario' }) {
  return (
    <Pressable style={[styles.boton, variante === 'peligro' && styles.peligro]} onPress={onPress}>
      <Text style={styles.texto}>{titulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: { backgroundColor: COLORES.primario, borderRadius: 8, paddingVertical: 12, paddingHorizontal: 20, alignItems: 'center', marginVertical: 8 },
  peligro: { backgroundColor: COLORES.peligro },
  texto: { color: '#fff', fontWeight: 'bold' },
});
