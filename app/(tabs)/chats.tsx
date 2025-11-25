import { View, StyleSheet, FlatList } from 'react-native';
import { Text } from 'react-native-paper';
import { router } from 'expo-router';
import { useConversations } from '../../lib/hooks/useChat';
import { ConversationItem } from '../../components/chat/ConversationItem';

export default function ChatsScreen() {
  const { conversations, isLoading } = useConversations();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (!conversations || conversations.length === 0) {
    return (
      <View style={styles.container}>
        <Text variant="bodyLarge" style={styles.emptyText}>
          No conversations yet
        </Text>
        <Text variant="bodyMedium" style={styles.emptySubtext}>
          Start chatting with someone from Discover
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ConversationItem
            conversation={item}
            onPress={() => router.push(`/chat/${item.id}`)}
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
  emptySubtext: {
    textAlign: 'center',
    marginTop: 8,
    color: '#9ca3af',
  },
});

