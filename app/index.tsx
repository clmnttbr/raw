import { useEffect } from 'react';
import { Redirect } from 'expo-router';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/hooks/useAuth';

export default function Index() {
  const { session, loading, profile } = useAuth();

  if (loading) {
    return null; // Or a loading screen
  }

  if (!session) {
    return <Redirect href="/(auth)/login" />;
  }

  if (session && !profile) {
    return <Redirect href="/(auth)/profile-setup" />;
  }

  return <Redirect href="/(tabs)/discover" />;
}

