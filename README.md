# Persisted Login with Redux

A React Native app demonstrating persistent authentication state using Redux Toolkit and Redux Persist.

## Features

- **Redux State Management**: Uses @reduxjs/toolkit for clean, efficient state management
- **Persistent Authentication**: Login state survives app restarts using redux-persist with AsyncStorage
- **Mock Authentication**: Simple validation (any non-empty credentials work)
- **Clean UI**: Modern, responsive design with proper error handling
- **Safe Area Support**: Optimized for all device types with proper spacing

## Setup & Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Test the app**:
   - Open the app in your browser or Expo Go
   - Login with any email and password (must not be empty)
   - Close the app completely and reopen it
   - You should remain logged in

## How to Test Persistence

1. **Login**: Enter any email (e.g., `test@example.com`) and password (e.g., `password123`)
2. **Verify Login**: You should see the home screen with your welcome message
3. **Close App**: Completely close/kill the app (not just minimize)
4. **Reopen App**: Launch the app again
5. **Verify Persistence**: You should go directly to the home screen without needing to login again

## Project Structure

```
├── app/                    # Expo Router screens
├── components/            # Reusable components
│   ├── AuthNavigator.tsx  # Handles auth-based navigation
│   └── StoreProvider.tsx  # Redux store provider with persistence
├── hooks/                 # Custom hooks
│   ├── useAppDispatch.ts  # Typed dispatch hook
│   └── useAppSelector.ts  # Typed selector hook
├── screens/               # Screen components
│   ├── LoginScreen.tsx    # Login form with validation
│   └── HomeScreen.tsx     # Protected home screen
├── services/              # API services
│   └── authService.ts     # Mock authentication service
├── store/                 # Redux store configuration
│   ├── index.ts          # Store setup with persistence
│   └── slices/           # Redux slices
│       └── authSlice.ts  # Authentication slice
└── types/                 # TypeScript type definitions
    └── auth.ts           # Authentication types
```

## Key Technologies

- **React Native**: Cross-platform mobile development
- **Expo Router**: File-based routing system
- **Redux Toolkit**: Modern Redux with simplified syntax
- **Redux Persist**: Automatic state persistence
- **AsyncStorage**: React Native storage solution
- **TypeScript**: Type safety throughout the application

## Authentication Flow

1. **Initial Load**: App checks for persisted authentication state
2. **Unauthenticated**: Shows login screen
3. **Login**: Validates credentials and stores user data
4. **Authenticated**: Shows home screen with user information
5. **Persistence**: State is automatically saved to AsyncStorage
6. **App Restart**: Persisted state is rehydrated on app launch
7. **Logout**: Clears both memory and persisted state

## Mock Authentication

The app uses a simple mock authentication system:
- Any non-empty email and password combination will work
- The user's name is derived from the email prefix
- No real backend or API calls are made