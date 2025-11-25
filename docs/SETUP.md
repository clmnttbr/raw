# Setup Instructions

## Quick Start

### 1. Database Setup (Supabase)

1. Go to https://supabase.com/dashboard/project/evgmxrrinhgjyyrvkitd
2. Navigate to **SQL Editor**
3. Open `supabase/migrations/001_initial_schema.sql`
4. Copy the entire SQL content
5. Paste into SQL Editor and click **Run**
6. Verify tables are created:
   - Go to **Table Editor** and check for `profiles`, `conversations`, `messages`

### 2. Enable Realtime

1. In Supabase dashboard, go to **Database** > **Replication**
2. Find the `messages` table
3. Toggle **Enable** for replication
4. This enables real-time chat functionality

### 3. Environment Variables

The `.env` file is already configured with your Supabase credentials. If you need to update:

```bash
EXPO_PUBLIC_SUPABASE_URL=https://evgmxrrinhgjyyrvkitd.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Run the App

```bash
npm start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator  
- Scan QR code with Expo Go app on your phone

## Creating GitHub Repository

### Option 1: Using GitHub CLI (Recommended)

```bash
# Install GitHub CLI if not installed
# brew install gh (on macOS)

# Login to GitHub
gh auth login

# Create repository and push
gh repo create raw --private --source=. --remote=origin --push
```

### Option 2: Manual Setup

1. Go to https://github.com/new
2. Create a new repository named `raw` (private recommended)
3. Don't initialize with README (we already have one)
4. Run these commands:

```bash
git remote add origin https://github.com/YOUR_USERNAME/raw.git
git branch -M main
git push -u origin main
```

## Testing the App

1. **Sign Up**: Create a new account
2. **Create Profile**: Fill in your profile details
3. **Toggle Online**: Go to Profile tab and toggle online status
4. **Discover**: Go to Discover tab to see online users
5. **Start Chat**: Click on a profile and "Start Chat"
6. **Send Messages**: Test real-time messaging

## Troubleshooting

### "Missing Supabase environment variables"
- Check that `.env` file exists and has correct values
- Restart Expo dev server after changing `.env`

### "No online users"
- Make sure you've toggled your profile to "Online"
- Check that RLS policies are correctly set up
- Verify `is_online = true` in Supabase table editor

### Real-time chat not working
- Verify Realtime is enabled for `messages` table
- Check Supabase dashboard > Database > Replication

### TypeScript errors
- Run `npm install` to ensure all dependencies are installed
- Check that `tsconfig.json` is properly configured

## Next Steps

- Add photo upload functionality (Supabase Storage)
- Implement push notifications
- Add blocking feature
- Enhance matching algorithm
- Add location-based discovery

