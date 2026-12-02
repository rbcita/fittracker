import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RutinaScreen from './screens/RutinaScreen';
import EjercicioListScreen from './screens/EjercicioListScreen';
import EjercicioDetailScreen from './screens/EjercicioDetailScreen';
import UbicacionScreen from './screens/UbicacionScreen';
import { guardarRutina, leerRutina } from './storage/rutinaStorage';

// Stack = pila de pantallas: navigate() agrega una, la flecha de atrás la quita
const Stack = createNativeStackNavigator();

export default function App() {
  // La lista de ejercicios vive aquí (en App.js) para poder compartirla
  const [ejercicios, setEjercicios] = useState([]);
  // Evita guardar la lista vacía inicial encima de la rutina guardada
  const [cargado, setCargado] = useState(false);

  // Al abrir la app: se recupera la rutina guardada en AsyncStorage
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

  return (
    <NavigationContainer>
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
    </NavigationContainer>
  );
}
