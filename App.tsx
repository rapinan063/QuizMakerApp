import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { QuizProvider } from './src/context/QuizContext';

export default function App() {
  return (
    <QuizProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </QuizProvider>
  );
}
