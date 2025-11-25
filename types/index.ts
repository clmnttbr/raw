// App-specific types

export interface Profile {
  id: string;
  display_name: string;
  birth_year: number;
  bio: string | null;
  turn_ons: string | null;
  photo_url: string | null;
  is_online: boolean;
  last_seen_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Conversation {
  id: string;
  participant1_id: string;
  participant2_id: string;
  created_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  created_at: string;
}

export interface ConversationWithProfile extends Conversation {
  other_user: Profile;
  last_message: Message | null;
}

