import { User } from '@/types/auth';

// Mock authentication service
export const mockLogin = async (email: string, password: string): Promise<User> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Basic validation - any non-empty credentials are acceptable
  if (!email.trim() || !password.trim()) {
    throw new Error('Email and password are required');
  }
  
  // Mock user data
  const user: User = {
    email: email.trim(),
    name: email.split('@')[0] || 'User', // Use email prefix as name
  };
  
  return user;
};