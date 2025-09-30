import React from 'react';
import { useAppSelector } from '@/hooks/useAppSelector';
import LoginScreen from '@/screens/LoginScreen';
import HomeScreen from '@/screens/HomeScreen';

export default function AuthNavigator() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return isAuthenticated ? <HomeScreen /> : <LoginScreen />;
}