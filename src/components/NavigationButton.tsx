import { Link, type Href } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { palette } from '../theme';
import { SearchIcon } from './AppIcons';

type Props = {
  href: Href;
  label: string;
  mode?: 'text' | 'contained';
  push?: boolean;
};

export function NavigationButton({ href, label, mode = 'text', push }: Props) {
  const contained = mode === 'contained';
  const color = contained ? '#FFFFFF' : palette.primary;

  return (
    <Link href={href} push={push} asChild>
      <Pressable
        accessibilityRole="link"
        style={({ pressed }) => [
          styles.button,
          contained && styles.contained,
          pressed && styles.pressed,
        ]}
      >
        {contained && <SearchIcon color={color} size={18} />}
        <Text variant="labelLarge" style={{ color }}>{label}</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  contained: { backgroundColor: palette.primary },
  pressed: { opacity: 0.75 },
});
