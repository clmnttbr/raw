import { View, StyleSheet } from 'react-native';
import { Switch, Text } from 'react-native-paper';

interface OnlineToggleProps {
  isOnline: boolean;
  onToggle: (value: boolean) => void;
  loading?: boolean;
}

export function OnlineToggle({ isOnline, onToggle, loading = false }: OnlineToggleProps) {
  return (
    <View style={styles.container}>
      <Text variant="bodyLarge" style={styles.label}>
        {isOnline ? 'Online' : 'Offline'}
      </Text>
      <Switch
        value={isOnline}
        onValueChange={onToggle}
        disabled={loading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  label: {
    fontWeight: '500',
  },
});

