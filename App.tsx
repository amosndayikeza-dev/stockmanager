
import './global.css';

import { StatusBar } from 'expo-status-bar';

import AppNavigator from './src/navigation/AppNavigator';
import { useEffect } from 'react';
import { useAuthStore } from './src/features/auth/store/auth.store';


export default function App() {

  const restoreSession = useAuthStore((s) => s.restoreSession);

    useEffect(() => {
        restoreSession();
      }, []
    );

  return (
    <>
      <StatusBar style="dark" />
      <AppNavigator />
    </>
  );
}
