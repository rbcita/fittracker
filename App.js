import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigation/AppNavigator';

// App.js solo es el punto de entrada: monta la navegación
export default function App() {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}
