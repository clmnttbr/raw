# Raw - Dating App MVP

A mobile-only dating app built with React Native, Expo, and Supabase.

## Features

- ✅ Email/password authentication
- ✅ User profiles with bio and turn-ons
- ✅ Online/offline status toggle
- ✅ Discover feed (online users only)
- ✅ Real-time chat between users
- ✅ Conversation list with last message preview

## Tech Stack

- **React Native** with **Expo**
- **Expo Router** for navigation
- **React Native Paper** for UI components
- **Supabase** for backend (PostgreSQL, Auth, Realtime)
- **TanStack Query** for data fetching
- **TypeScript** throughout

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI
- Supabase account

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Fill in your Supabase credentials

4. Set up Supabase database:
   - Run the migration in `supabase/migrations/001_initial_schema.sql`
   - Enable Realtime for the `messages` table

5. Start the development server:
   ```bash
   npm start
   ```

## Project Structure

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for detailed architecture documentation.

## Deployment

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for deployment instructions.

## Development

- Run on iOS: `npm run ios`
- Run on Android: `npm run android`
- Run on Web: `npm run web`

## License

Private project

