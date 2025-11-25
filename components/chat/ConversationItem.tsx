import { View, StyleSheet } from 'react-native';
import { Card, Text, Avatar } from 'react-native-paper';
import { ConversationWithProfile } from '../../types';

interface ConversationItemProps {
  conversation: ConversationWithProfile;
  onPress: () => void;
}

export function ConversationItem({ conversation, onPress }: ConversationItemProps) {
  const formatTime = (dateString: string | null) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Content>
        <View style={styles.container}>
          <Avatar.Text
            size={50}
            label={conversation.other_user.display_name.charAt(0).toUpperCase()}
            style={styles.avatar}
          />
          <View style={styles.content}>
            <View style={styles.header}>
              <Text variant="titleMedium" style={styles.name}>
                {conversation.other_user.display_name}
              </Text>
              {conversation.last_message && (
                <Text variant="bodySmall" style={styles.time}>
                  {formatTime(conversation.last_message.created_at)}
                </Text>
              )}
            </View>
            {conversation.last_message && (
              <Text variant="bodyMedium" style={styles.preview} numberOfLines={1}>
                {conversation.last_message.content}
              </Text>
            )}
          </View>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 4,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontWeight: '600',
    flex: 1,
  },
  time: {
    color: '#6b7280',
    marginLeft: 8,
  },
  preview: {
    color: '#6b7280',
  },
});

