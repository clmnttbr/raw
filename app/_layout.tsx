import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

const theme = {
  colors: {
    primary: '#6366f1', // Indigo
    accent: '#ec4899', // Pink
    background: '#ffffff',
    surface: '#f9fafb',
    text: '#111827',
    onSurface: '#111827',
    disabled: '#9ca3af',
    placeholder: '#6b7280',
    backdrop: 'rgba(0, 0, 0, 0.5)',
  },
  dark: false,
};

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={theme}>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#ffffff' },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="chat/[id]"
            options={{
              headerShown: true,
              headerStyle: {
                backgroundColor: '#ffffff',
              },
              headerTintColor: '#111827',
            }}
          />
          <Stack.Screen
            name="profile/[id]"
            options={{
              headerShown: true,
              title: 'Profile',
              headerStyle: {
                backgroundColor: '#ffffff',
              },
              headerTintColor: '#111827',
            }}
          />
        </Stack>
      </PaperProvider>
    </QueryClientProvider>
  );
}

