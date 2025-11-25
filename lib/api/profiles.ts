import { supabase } from '../supabase';
import { Profile } from '../../types';

export async function getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }

  return data as Profile;
}

export async function getOnlineProfiles(excludeUserId: string): Promise<Profile[]> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('is_online', true)
    .neq('id', excludeUserId)
    .order('last_seen_at', { ascending: false, nullsFirst: false });

  if (error) {
    console.error('Error fetching online profiles:', error);
    return [];
  }

  return (data || []) as Profile[];
}

export async function createProfile(profileData: {
  display_name: string;
  birth_year: number;
  bio?: string;
  turn_ons?: string;
  photo_url?: string;
}): Promise<Profile | null> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from('profiles')
    .insert({
      id: user.id,
      ...profileData,
      is_online: false,
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating profile:', error);
    return null;
  }

  return data as Profile;
}

export async function updateProfile(
  userId: string,
  updates: Partial<Omit<Profile, 'id' | 'created_at' | 'updated_at'>>
): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (error) {
    console.error('Error updating profile:', error);
    return null;
  }

  return data as Profile;
}

export async function toggleOnlineStatus(
  userId: string,
  isOnline: boolean
): Promise<Profile | null> {
  return updateProfile(userId, {
    is_online: isOnline,
    last_seen_at: isOnline ? new Date().toISOString() : null,
  });
}

