import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Manrope_600SemiBold, Manrope_700Bold } from '@expo-google-fonts/manrope';
import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { JetBrainsMono_500Medium } from '@expo-google-fonts/jetbrains-mono';
import * as SplashScreen from 'expo-splash-screen';
import AppNavigator from './src/navigation';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);
  const [fontErrorState, setFontErrorState] = useState(false);

  const [fontsLoaded, fontError] = useFonts({
    Manrope_600SemiBold,
    Manrope_700Bold,
    Inter_400Regular,
    Inter_600SemiBold,
    JetBrainsMono_500Medium,
  });

  useEffect(() => {
    // Safety timeout: If fonts don't load in 4 seconds, proceed anyway
    const timer = setTimeout(() => {
      if (!fontsLoaded) {
        console.warn('Font loading timeout - proceeding with system fonts');
        setAppIsReady(true);
        setFontErrorState(true);
      }
    }, 4000);

    if (fontsLoaded || fontError) {
      setAppIsReady(true);
      if (fontError) setFontErrorState(true);
      clearTimeout(timer);
    }

    return () => clearTimeout(timer);
  }, [fontsLoaded, fontError]);

  const onLayoutRootView = React.useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync().catch(() => {});
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return (
      <View style={{ flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2B5783" />
        <Text style={{ marginTop: 20, color: '#505F76', fontSize: 14 }}>Preparing CareRoute...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <SafeAreaProvider>
        <AppNavigator />
      </SafeAreaProvider>
    </View>
  );
}
