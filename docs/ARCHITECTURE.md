# Architecture Documentation

## Tech Stack

- **Frontend**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **UI Library**: React Native Paper
- **State Management**: TanStack Query (React Query) for server state
- **Backend**: Supabase (PostgreSQL, Auth, Realtime, Storage)
- **Local Storage**: AsyncStorage for session persistence

## Project Structure

```
app/                    # Expo Router pages
  (auth)/              # Auth group (login, signup, profile-setup)
  (tabs)/              # Main app tabs (discover, chats, profile)
  chat/[id].tsx        # Individual chat screen
  profile/[id].tsx     # View other user's profile

components/            # Reusable components
  ui/                  # Base UI components
  profile/             # Profile-related components
  chat/                # Chat-related components

lib/
  supabase.ts          # Supabase client configuration
  api/                 # API functions (profiles, conversations, messages)
  hooks/               # Custom React hooks (useAuth, useProfiles, useChat)

types/                 # TypeScript type definitions

supabase/
  migrations/          # Database migration files
```

## Data Flow

1. **Authentication**: Supabase Auth → AsyncStorage → useAuth hook
2. **Profile Management**: API functions → React Query → UI components
3. **Real-time Chat**: Supabase Realtime subscriptions → React Query → UI updates

## Key Design Decisions

### 1. Direct Chat (No Matching)
- Users can directly start chatting without mutual matching
- Simplifies MVP implementation
- Can add matching logic later

### 2. Online/Offline Status
- `is_online` boolean flag in profiles table
- Users only appear in discover feed when online
- Can still chat when offline (existing conversations)

### 3. Conversation Model
- 1:1 conversations only for MVP
- Participant IDs stored in sorted order for consistency
- Unique constraint prevents duplicate conversations

### 4. Real-time Messaging
- Supabase Realtime subscriptions on messages table
- Automatic UI updates when new messages arrive
- Optimistic updates for better UX

## Security

- Row Level Security (RLS) enabled on all tables
- Users can only:
  - Read/update their own profile
  - Read online profiles (excluding themselves)
  - Read/write messages in their conversations
  - Read conversations they participate in

## Future Enhancements

- Photo uploads (Supabase Storage)
- Push notifications
- Blocking functionality
- Group conversations
- Matching algorithm
- Location-based discovery

