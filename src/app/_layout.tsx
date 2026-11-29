import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FavoritesProvider } from '../context/FavoritesContext';
import { appTheme, palette } from '../theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={appTheme}>
        <FavoritesProvider>
          <StatusBar style="dark" />
          <Stack screenOptions={{
            headerStyle: { backgroundColor: palette.background },
            headerTintColor: palette.primary,
            headerTitleStyle: { color: palette.text },
            contentStyle: { backgroundColor: palette.background },
          }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="vehicle/[id]" options={{ title: 'Ficha técnica' }} />
          </Stack>
        </FavoritesProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
