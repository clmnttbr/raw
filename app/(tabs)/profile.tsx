import { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, Card, Avatar } from 'react-native-paper';
import { router } from 'expo-router';
import { useAuth } from '../../lib/hooks/useAuth';
import { useUpdateProfile, useToggleOnlineStatus } from '../../lib/hooks/useProfiles';
import { OnlineToggle } from '../../components/profile/OnlineToggle';
import { supabase } from '../../lib/supabase';

export default function ProfileScreen() {
  const { user, profile } = useAuth();
  const updateProfile = useUpdateProfile();
  const toggleOnline = useToggleOnlineStatus();
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState(profile?.display_name || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [turnOns, setTurnOns] = useState(profile?.turn_ons || '');

  const handleSave = async () => {
    if (!user || !profile) return;

    updateProfile.mutate(
      {
        userId: user.id,
        updates: {
          display_name: displayName.trim(),
          bio: bio.trim() || null,
          turn_ons: turnOns.trim() || null,
        },
      },
      {
        onSuccess: () => {
          setIsEditing(false);
          Alert.alert('Success', 'Profile updated');
        },
        onError: (error: any) => {
          Alert.alert('Error', error.message || 'Failed to update profile');
        },
      }
    );
  };

  const handleToggleOnline = (value: boolean) => {
    if (!user) return;
    toggleOnline.mutate({ userId: user.id, isOnline: value });
  };

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await supabase.auth.signOut();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  if (!profile) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const age = new Date().getFullYear() - profile.birth_year;

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <Avatar.Text
              size={80}
              label={profile.display_name.charAt(0).toUpperCase()}
              style={styles.avatar}
            />
            <View style={styles.headerText}>
              <Text variant="headlineSmall">{profile.display_name}</Text>
              <Text variant="bodyMedium" style={styles.age}>
                {age} years old
              </Text>
            </View>
          </View>

          <OnlineToggle
            isOnline={profile.is_online}
            onToggle={handleToggleOnline}
            loading={toggleOnline.isPending}
          />

          {isEditing ? (
            <>
              <TextInput
                label="Display Name"
                value={displayName}
                onChangeText={setDisplayName}
                mode="outlined"
                style={styles.input}
              />
              <TextInput
                label="Bio"
                value={bio}
                onChangeText={setBio}
                mode="outlined"
                multiline
                numberOfLines={4}
                style={styles.input}
              />
              <TextInput
                label="Turn-ons"
                value={turnOns}
                onChangeText={setTurnOns}
                mode="outlined"
                multiline
                numberOfLines={4}
                style={styles.input}
              />
              <View style={styles.buttonRow}>
                <Button
                  mode="outlined"
                  onPress={() => {
                    setIsEditing(false);
                    setDisplayName(profile.display_name);
                    setBio(profile.bio || '');
                    setTurnOns(profile.turn_ons || '');
                  }}
                  style={styles.button}
                >
                  Cancel
                </Button>
                <Button
                  mode="contained"
                  onPress={handleSave}
                  loading={updateProfile.isPending}
                  style={styles.button}
                >
                  Save
                </Button>
              </View>
            </>
          ) : (
            <>
              {profile.bio && (
                <View style={styles.section}>
                  <Text variant="titleMedium" style={styles.sectionTitle}>
                    Bio
                  </Text>
                  <Text variant="bodyMedium">{profile.bio}</Text>
                </View>
              )}

              {profile.turn_ons && (
                <View style={styles.section}>
                  <Text variant="titleMedium" style={styles.sectionTitle}>
                    Turn-ons
                  </Text>
                  <Text variant="bodyMedium">{profile.turn_ons}</Text>
                </View>
              )}

              <Button
                mode="outlined"
                onPress={() => setIsEditing(true)}
                style={styles.editButton}
              >
                Edit Profile
              </Button>
            </>
          )}

          <Button
            mode="text"
            onPress={handleLogout}
            textColor="#ef4444"
            style={styles.logoutButton}
          >
            Logout
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  card: {
    margin: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    marginRight: 16,
  },
  headerText: {
    flex: 1,
  },
  age: {
    color: '#6b7280',
    marginTop: 4,
  },
  section: {
    marginTop: 16,
  },
  sectionTitle: {
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  button: {
    flex: 1,
  },
  editButton: {
    marginTop: 16,
  },
  logoutButton: {
    marginTop: 24,
  },
});

