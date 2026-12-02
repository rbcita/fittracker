import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

// Pantalla de carga centrada. El texto es opcional
export default function Cargando({ texto }) {
  return (
    <View style={styles.centro}>
      <ActivityIndicator size="large" />
      {texto ? <Text>{texto}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
});
