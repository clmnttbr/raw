import { supabase } from '../supabase';
import { Conversation } from '../../types';

export async function getConversations(userId: string): Promise<Conversation[]> {
  const { data, error } = await supabase
    .from('conversations')
    .select('*')
    .or(`participant1_id.eq.${userId},participant2_id.eq.${userId}`)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching conversations:', error);
    return [];
  }

  return (data || []) as Conversation[];
}

export async function getConversation(
  userId: string,
  otherUserId: string
): Promise<Conversation | null> {
  const { data, error } = await supabase
    .from('conversations')
    .select('*')
    .or(`and(participant1_id.eq.${userId},participant2_id.eq.${otherUserId}),and(participant1_id.eq.${otherUserId},participant2_id.eq.${userId})`)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      // No conversation found
      return null;
    }
    console.error('Error fetching conversation:', error);
    return null;
  }

  return data as Conversation;
}

export async function createConversation(
  userId: string,
  otherUserId: string
): Promise<Conversation | null> {
  // Check if conversation already exists
  const existing = await getConversation(userId, otherUserId);
  if (existing) {
    return existing;
  }

  // Create new conversation (always put smaller ID first for consistency)
  const participant1 = userId < otherUserId ? userId : otherUserId;
  const participant2 = userId < otherUserId ? otherUserId : userId;

  const { data, error } = await supabase
    .from('conversations')
    .insert({
      participant1_id: participant1,
      participant2_id: participant2,
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating conversation:', error);
    return null;
  }

  return data as Conversation;
}

