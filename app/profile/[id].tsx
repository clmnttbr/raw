import { useLocalSearchParams, router } from 'expo-router';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Avatar, Button } from 'react-native-paper';
import { useProfile } from '../../lib/hooks/useProfiles';
import { useCreateConversation } from '../../lib/hooks/useChat';

export default function ProfileDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: profile, isLoading } = useProfile(id);
  const createConversation = useCreateConversation();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.container}>
        <Text>Profile not found</Text>
      </View>
    );
  }

  const age = new Date().getFullYear() - profile.birth_year;

  const handleStartChat = () => {
    if (!id) return;
    createConversation.mutate(
      { otherUserId: id },
      {
        onSuccess: (conversation) => {
          if (conversation) {
            router.push(`/chat/${conversation.id}`);
          }
        },
      }
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <Avatar.Text
              size={100}
              label={profile.display_name.charAt(0).toUpperCase()}
              style={styles.avatar}
            />
            <View style={styles.headerText}>
              <Text variant="headlineSmall">{profile.display_name}</Text>
              <Text variant="bodyMedium" style={styles.age}>
                {age} years old
              </Text>
              <View style={styles.statusContainer}>
                <View style={[styles.statusDot, profile.is_online && styles.statusDotOnline]} />
                <Text variant="bodySmall" style={styles.statusText}>
                  {profile.is_online ? 'Online' : 'Offline'}
                </Text>
              </View>
            </View>
          </View>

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
            mode="contained"
            onPress={handleStartChat}
            loading={createConversation.isPending}
            disabled={createConversation.isPending}
            style={styles.chatButton}
          >
            Start Chat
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
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    marginBottom: 16,
  },
  headerText: {
    alignItems: 'center',
  },
  age: {
    color: '#6b7280',
    marginTop: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#9ca3af',
    marginRight: 6,
  },
  statusDotOnline: {
    backgroundColor: '#10b981',
  },
  statusText: {
    color: '#6b7280',
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    marginBottom: 8,
    fontWeight: '600',
  },
  chatButton: {
    marginTop: 24,
    paddingVertical: 4,
  },
});

