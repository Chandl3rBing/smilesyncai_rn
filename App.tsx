// App.tsx — SmileSync AI (React Native)
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import LoginScreen from './src/screens/LoginScreen';
import RoleSelectionScreen from './src/screens/RoleSelectionScreen';
import StudentNavigator from './src/navigation/StudentNavigator';
import PatientNavigator from './src/navigation/PatientNavigator';

export type RootStackParamList = {
  Login: undefined;
  RoleSelection: undefined;
  StudentMain: undefined;
  PatientMain: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
          <Stack.Screen name="StudentMain" component={StudentNavigator} />
          <Stack.Screen name="PatientMain" component={PatientNavigator} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
