import { useQuery } from '@tanstack/react-query';
import { supabase } from '../supabase';
import { Conversation, Profile } from '../../types';
import { useAuth } from './useAuth';

export function useConversation(conversationId: string | undefined) {
  const { user } = useAuth();

  const { data: conversation, isLoading: isLoadingConv } = useQuery<Conversation | null>({
    queryKey: ['conversation', conversationId],
    queryFn: async () => {
      if (!conversationId) return null;
      const { data, error } = await supabase
        .from('conversations')
        .select('*')
        .eq('id', conversationId)
        .single();
      if (error) return null;
      return data as Conversation;
    },
    enabled: !!conversationId,
  });

  const otherUserId = conversation
    ? conversation.participant1_id === user?.id
      ? conversation.participant2_id
      : conversation.participant1_id
    : undefined;

  const { data: otherUser } = useQuery<Profile | null>({
    queryKey: ['profile', otherUserId],
    queryFn: async () => {
      if (!otherUserId) return null;
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', otherUserId)
        .single();
      if (error) return null;
      return data as Profile;
    },
    enabled: !!otherUserId,
  });

  return {
    conversation,
    otherUser,
    isLoading: isLoadingConv,
  };
}

