import { Tabs } from 'expo-router';
import { Icon } from 'react-native-paper';
import { palette } from '../../theme';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: palette.primary,
      tabBarInactiveTintColor: palette.muted,
      tabBarStyle: { backgroundColor: palette.surface, borderTopColor: palette.border },
    }}>
      <Tabs.Screen name="index" options={{
        title: 'Explorar',
        tabBarIcon: ({ color, size }) => <Icon source="magnify" color={typeof color === 'string' ? color : palette.muted} size={size} />,
      }} />
      <Tabs.Screen name="favorites" options={{
        title: 'Favoritos',
        tabBarIcon: ({ color, size }) => <Icon source="heart-outline" color={typeof color === 'string' ? color : palette.muted} size={size} />,
      }} />
    </Tabs>
  );
}
