import React from 'react';
import StoreProvider from '@/components/StoreProvider';
import AuthNavigator from '@/components/AuthNavigator';

export default function App() {
  return (
    <StoreProvider>
      <AuthNavigator />
    </StoreProvider>
  );
}