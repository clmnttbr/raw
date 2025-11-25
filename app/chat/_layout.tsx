import { Stack, useLocalSearchParams } from 'expo-router';
import { useConversation } from '../../lib/hooks/useConversation';

export default function ChatLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#ffffff',
        },
        headerTintColor: '#111827',
      }}
    >
      <Stack.Screen
        name="[id]"
        options={({ route }) => {
          // Note: We can't use hooks here, so title will be set dynamically in the screen
          return {
            title: 'Chat',
          };
        }}
      />
    </Stack>
  );
}

