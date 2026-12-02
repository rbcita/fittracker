import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RutinaScreen from '../screens/RutinaScreen';
import EjercicioListScreen from '../screens/EjercicioListScreen';
import EjercicioDetailScreen from '../screens/EjercicioDetailScreen';
import UbicacionScreen from '../screens/UbicacionScreen';
import useRutina from '../hooks/useRutina';

// Stack = pila de pantallas: navigate() agrega una, la flecha de atrás la quita
const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  // La rutina se comparte con la pantalla 1 (estado + AsyncStorage en el hook)
  const { ejercicios, agregar, borrar } = useRutina();

  return (
    <Stack.Navigator>
      {/* Pantalla 1: recibe la lista y las funciones como props */}
      <Stack.Screen name="Rutina" options={{ title: 'FitTracker' }}>
        {(props) => (
          <RutinaScreen {...props} ejercicios={ejercicios} onAgregar={agregar} onBorrar={borrar} />
        )}
      </Stack.Screen>
      {/* Pantallas 2 y 3: consumen la API pública de ejercicios (wger) */}
      <Stack.Screen name="EjercicioList" component={EjercicioListScreen} options={{ title: 'Catálogo' }} />
      <Stack.Screen name="EjercicioDetail" component={EjercicioDetailScreen} options={{ title: 'Detalle' }} />
      {/* Pantalla 4: GPS (expo-location) + AsyncStorage */}
      <Stack.Screen name="Ubicacion" component={UbicacionScreen} options={{ title: 'Lugar de entrenamiento' }} />
    </Stack.Navigator>
  );
}
