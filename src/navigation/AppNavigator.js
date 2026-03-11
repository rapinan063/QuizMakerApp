import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import CreateQuizScreen from '../screens/CreateQuizScreen';
import PlayQuizScreen from '../screens/PlayQuizScreen';
import ResultScreen from '../screens/ResultScreen';
import QuestionLibraryScreen from '../screens/QuestionLibraryScreen';
import EditQuestionScreen from '../screens/EditQuestionScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="CreateQuiz" component={CreateQuizScreen} />
      <Stack.Screen name="PlayQuiz" component={PlayQuizScreen} />
      <Stack.Screen name="Result" component={ResultScreen} />
      <Stack.Screen name="Library" component={QuestionLibraryScreen} />
      <Stack.Screen name="EditQuestion" component={EditQuestionScreen} />
    </Stack.Navigator>
  );
}
