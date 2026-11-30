import { Tabs } from 'expo-router';
import { AppHeader } from '../../components/AppHeader';
import { HeartIcon, SearchIcon } from '../../components/AppIcons';
import { palette } from '../../theme';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      header: ({ options }) => <AppHeader title={options.title ?? 'Explorar'} />,
      tabBarActiveTintColor: palette.primary,
      tabBarInactiveTintColor: palette.muted,
      tabBarStyle: { backgroundColor: palette.surface, borderTopColor: palette.border },
    }}>
      <Tabs.Screen name="index" options={{
        title: 'Explorar',
        tabBarIcon: ({ color, size }) => <SearchIcon color={typeof color === 'string' ? color : palette.muted} size={size} />,
      }} />
      <Tabs.Screen name="favorites" options={{
        title: 'Favoritos',
        tabBarIcon: ({ color, size, focused }) => <HeartIcon color={typeof color === 'string' ? color : palette.muted} size={size} filled={focused} />,
      }} />
    </Tabs>
  );
}
