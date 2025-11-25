import { View, StyleSheet } from 'react-native';
import { Card, Text, Avatar } from 'react-native-paper';
import { Profile } from '../../types';

interface ProfileCardProps {
  profile: Profile;
  onPress: () => void;
}

export function ProfileCard({ profile, onPress }: ProfileCardProps) {
  const age = new Date().getFullYear() - profile.birth_year;
  const bioPreview = profile.bio ? (profile.bio.length > 100 ? profile.bio.substring(0, 100) + '...' : profile.bio) : null;

  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Content>
        <View style={styles.header}>
          <Avatar.Text
            size={60}
            label={profile.display_name.charAt(0).toUpperCase()}
            style={styles.avatar}
          />
          <View style={styles.headerText}>
            <Text variant="titleMedium" style={styles.name}>
              {profile.display_name}
            </Text>
            <Text variant="bodySmall" style={styles.age}>
              {age} years old
            </Text>
          </View>
        </View>

        {bioPreview && (
          <Text variant="bodyMedium" style={styles.bio} numberOfLines={2}>
            {bioPreview}
          </Text>
        )}

        {profile.turn_ons && (
          <Text variant="bodySmall" style={styles.turnOns} numberOfLines={2}>
            {profile.turn_ons}
          </Text>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontWeight: '600',
  },
  age: {
    color: '#6b7280',
    marginTop: 2,
  },
  bio: {
    marginTop: 8,
    color: '#374151',
  },
  turnOns: {
    marginTop: 8,
    color: '#6b7280',
    fontStyle: 'italic',
  },
});

