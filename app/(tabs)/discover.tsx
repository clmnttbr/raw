import { View, StyleSheet, FlatList } from 'react-native';
import { Text } from 'react-native-paper';
import { router } from 'expo-router';
import { useAuth } from '../../lib/hooks/useAuth';
import { useOnlineProfiles } from '../../lib/hooks/useProfiles';
import { ProfileCard } from '../../components/profile/ProfileCard';

export default function DiscoverScreen() {
  const { user } = useAuth();
  const { data: profiles, isLoading } = useOnlineProfiles(user?.id);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!profiles || profiles.length === 0) {
    return (
      <View style={styles.container}>
        <Text variant="bodyLarge" style={styles.emptyText}>
          No online users at the moment
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={profiles}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProfileCard
            profile={item}
            onPress={() => router.push(`/profile/${item.id}`)}
          />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  list: {
    paddingVertical: 8,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 48,
    color: '#6b7280',
  },
});

