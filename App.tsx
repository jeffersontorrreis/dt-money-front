import { GestureHandlerRootView } from 'react-native-gesture-handler';


import './src/styles/global.css';
import { NavigationRoutes } from './src/routes';
import AuthProvider from './src/contexts/alth.context';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <NavigationRoutes />
      </AuthProvider>
    </GestureHandlerRootView>
  );
}

