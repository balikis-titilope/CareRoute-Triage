import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { IntakeStackParamList } from './types';

import IntakeWizardScreen from '../screens/intake/IntakeWizardScreen';
import IntakeProcessingScreen from '../screens/intake/IntakeProcessingScreen';
import IntakeResultScreen from '../screens/intake/IntakeResultScreen';

const Stack = createNativeStackNavigator<IntakeStackParamList>();

export function IntakeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="IntakeWizard" component={IntakeWizardScreen} />
      <Stack.Screen name="IntakeProcessing" component={IntakeProcessingScreen} />
      <Stack.Screen name="IntakeResult" component={IntakeResultScreen} />
    </Stack.Navigator>
  );
}
