
import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TabNavigator from './TabNavigator';

import OnboardingScreen from '../features/auth/screens/OnboardingScreen';
import SignInScreen from '../features/auth/screens/SignInScreen';
import { useAuthStore } from '../features/auth/store/auth.store';
import SignUpScreen from '../features/auth/screens/SignUpScreen';


import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#F8FAF5' },
        }}
      >
        {isAuthenticated ? (
          // ✅ Si connecté : Application principale
          <Stack.Screen name="MainTabs" component={TabNavigator} />
        ) : (
          //  Si non connecté : Écrans d'auth
          <>
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="SignIn" component={SignInScreen} />
            <Stack.Screen name='SignUp' component={SignUpScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
