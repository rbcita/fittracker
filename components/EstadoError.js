import { StyleSheet, Text, View } from 'react-native';
import Boton from './Boton';
import { COLORES } from '../constants/colores';

// Mensaje de error con botón REINTENTAR (lo usan el catálogo y el detalle)
export default function EstadoError({ mensaje, onReintentar }) {
  return (
    <View style={styles.centro}>
      <Text style={styles.error}>{mensaje}</Text>
      <Boton titulo="REINTENTAR" onPress={onReintentar} />
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  error: { color: COLORES.peligro, textAlign: 'center', marginBottom: 4 },
});
