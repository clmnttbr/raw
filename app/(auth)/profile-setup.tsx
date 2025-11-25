import { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import { router } from 'expo-router';
import { useAuth } from '../../lib/hooks/useAuth';
import { useCreateProfile } from '../../lib/hooks/useProfiles';

export default function ProfileSetupScreen() {
  const { user } = useAuth();
  const createProfile = useCreateProfile();
  const [displayName, setDisplayName] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [bio, setBio] = useState('');
  const [turnOns, setTurnOns] = useState('');

  const currentYear = new Date().getFullYear();
  const minYear = currentYear - 100;
  const maxYear = currentYear - 18;

  const handleCreateProfile = async () => {
    if (!displayName.trim()) {
      Alert.alert('Error', 'Display name is required');
      return;
    }

    const year = parseInt(birthYear);
    if (!birthYear || isNaN(year) || year < minYear || year > maxYear) {
      Alert.alert('Error', `Please enter a valid birth year (${minYear}-${maxYear})`);
      return;
    }

    if (!user) {
      Alert.alert('Error', 'You must be logged in to create a profile');
      return;
    }

    createProfile.mutate(
      {
        display_name: displayName.trim(),
        birth_year: year,
        bio: bio.trim() || null,
        turn_ons: turnOns.trim() || null,
      },
      {
        onSuccess: (profile) => {
          if (profile) {
            router.replace('/(tabs)/discover');
          } else {
            Alert.alert('Error', 'Failed to create profile');
          }
        },
        onError: (error: any) => {
          Alert.alert('Error', error.message || 'Failed to create profile');
        },
      }
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <Text variant="headlineMedium" style={styles.title}>
          Create Your Profile
        </Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          Tell us about yourself
        </Text>

        <TextInput
          label="Display Name *"
          value={displayName}
          onChangeText={setDisplayName}
          mode="outlined"
          style={styles.input}
          placeholder="Choose a name"
        />

        <TextInput
          label="Birth Year *"
          value={birthYear}
          onChangeText={setBirthYear}
          mode="outlined"
          keyboardType="number-pad"
          style={styles.input}
          placeholder={`${minYear}-${maxYear}`}
        />

        <TextInput
          label="Bio"
          value={bio}
          onChangeText={setBio}
          mode="outlined"
          multiline
          numberOfLines={4}
          style={styles.input}
          placeholder="Tell us about yourself..."
        />

        <TextInput
          label="Turn-ons"
          value={turnOns}
          onChangeText={setTurnOns}
          mode="outlined"
          multiline
          numberOfLines={4}
          style={styles.input}
          placeholder="What are you into?"
        />

        <Button
          mode="contained"
          onPress={handleCreateProfile}
          loading={createProfile.isPending}
          disabled={createProfile.isPending}
          style={styles.button}
        >
          Create Profile
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
  },
  content: {
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 32,
    textAlign: 'center',
    color: '#6b7280',
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
    paddingVertical: 4,
  },
});

