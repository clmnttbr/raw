import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import {
  getConversations,
  getConversation,
  createConversation,
} from '../api/conversations';
import { getMessages, sendMessage } from '../api/messages';
import { Conversation, Message, Profile, ConversationWithProfile } from '../../types';
import { useAuth } from './useAuth';

export function useConversations() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: conversations = [], isLoading } = useQuery<Conversation[]>({
    queryKey: ['conversations', user?.id],
    queryFn: () => (user ? getConversations(user.id) : []),
    enabled: !!user,
  });

  // Fetch profiles and last messages for each conversation
  const { data: conversationsWithDetails = [] } = useQuery<ConversationWithProfile[]>({
    queryKey: ['conversationsWithDetails', conversations, user?.id],
    queryFn: async () => {
      if (!user || conversations.length === 0) return [];

      const details = await Promise.all(
        conversations.map(async (conv) => {
          const otherUserId =
            conv.participant1_id === user.id
              ? conv.participant2_id
              : conv.participant1_id;

          // Get other user's profile
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', otherUserId)
            .single();

          // Get last message
          const { data: messages } = await supabase
            .from('messages')
            .select('*')
            .eq('conversation_id', conv.id)
            .order('created_at', { ascending: false })
            .limit(1)
            .single();

          return {
            ...conv,
            other_user: profile as Profile,
            last_message: (messages as Message) || null,
          };
        })
      );

      return details.filter((d) => d.other_user) as ConversationWithProfile[];
    },
    enabled: !!user && conversations.length > 0,
  });

  return {
    conversations: conversationsWithDetails,
    isLoading,
  };
}

export function useCreateConversation() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ otherUserId }: { otherUserId: string }) => {
      if (!user) throw new Error('Not authenticated');
      return createConversation(user.id, otherUserId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
    },
  });
}

export function useMessages(conversationId: string | undefined) {
  const [messages, setMessages] = useState<Message[]>([]);

  const { data, isLoading } = useQuery<Message[]>({
    queryKey: ['messages', conversationId],
    queryFn: () => (conversationId ? getMessages(conversationId) : []),
    enabled: !!conversationId,
  });

  useEffect(() => {
    if (data) {
      setMessages(data);
    }
  }, [data]);

  // Set up real-time subscription
  useEffect(() => {
    if (!conversationId) return;

    const channel = supabase
      .channel(`messages:${conversationId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          const newMessage = payload.new as Message;
          setMessages((prev) => {
            // Avoid duplicates
            if (prev.some((m) => m.id === newMessage.id)) {
              return prev;
            }
            return [...prev, newMessage];
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [conversationId]);

  const sendMessageMutation = useMutation({
    mutationFn: async ({ content, senderId }: { content: string; senderId: string }) => {
      if (!conversationId) throw new Error('No conversation ID');
      return sendMessage(conversationId, senderId, content);
    },
    onSuccess: (newMessage) => {
      if (newMessage) {
        setMessages((prev) => {
          if (prev.some((m) => m.id === newMessage.id)) {
            return prev;
          }
          return [...prev, newMessage];
        });
      }
    },
  });

  return {
    messages,
    isLoading,
    sendMessage: (content: string, senderId: string) =>
      sendMessageMutation.mutate({ content, senderId }),
    isSending: sendMessageMutation.isPending,
  };
}

