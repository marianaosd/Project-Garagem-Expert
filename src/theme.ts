import { MD3LightTheme, type MD3Theme } from 'react-native-paper';

export const palette = {
  background: '#FFF7FA',
  surface: '#FFFFFF',
  primary: '#B4236F',
  primarySoft: '#FCE7F1',
  text: '#2E1A27',
  muted: '#765F6C',
  border: '#E9D5DF',
  error: '#A83232',
};

export const appTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: palette.primary,
    onPrimary: '#FFFFFF',
    primaryContainer: palette.primarySoft,
    onPrimaryContainer: palette.text,
    secondary: '#8F5273',
    background: palette.background,
    surface: palette.surface,
    surfaceVariant: palette.primarySoft,
    onSurface: palette.text,
    onSurfaceVariant: palette.muted,
    outline: palette.border,
    error: palette.error,
  },
};
