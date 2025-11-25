# Deployment Guide

## Database Setup (Supabase)

### 1. Apply Database Migration

1. Go to your Supabase project dashboard: https://supabase.com/dashboard/project/evgmxrrinhgjyyrvkitd
2. Navigate to SQL Editor
3. Copy the contents of `supabase/migrations/001_initial_schema.sql`
4. Paste and execute in the SQL Editor
5. Verify tables are created: `profiles`, `conversations`, `messages`

### 2. Enable Realtime for Messages

1. Go to Database > Replication in Supabase dashboard
2. Enable replication for the `messages` table
3. This enables real-time chat functionality

### 3. Verify RLS Policies

After running the migration, verify that Row Level Security is enabled:
- Go to Authentication > Policies
- Check that policies are created for all three tables

## Environment Variables

1. Copy `.env.example` to `.env` (already done with your credentials)
2. Ensure `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` are set

## Running the App

### Development

```bash
npm start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your phone

### Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build for iOS/Android
eas build --platform ios
eas build --platform android
```

## GitHub Actions (Future)

To set up automatic deployments:

1. Create `.github/workflows/deploy.yml`
2. Add Supabase migration auto-deployment
3. Configure secrets in GitHub repository settings

## Railway (If Needed)

If you need additional backend services:

1. Create Railway account
2. Connect GitHub repository
3. Configure environment variables
4. Deploy

