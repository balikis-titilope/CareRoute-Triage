import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { useAuthStore } from '../store/authStore';
import { colors } from '../theme/tokens';

import { PublicStack } from './PublicStack';
import { IntakeStack } from './IntakeStack';
// import { AdminStack } from './AdminStack'; // For Phase 4

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { loadFromStorage, isLoading, user } = useAuthStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* For now, we only handle public and intake. Admin comes later. */}
        <Stack.Screen name="Public" component={PublicStack} />
        <Stack.Screen name="Intake" component={IntakeStack} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
