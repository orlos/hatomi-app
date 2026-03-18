/**
 * Auth Hook - useUser (MOCK)
 * TODO: Replace with real authentication implementation
 */

export function useUser() {
  // Mock user data
  const mockUser = {
    id: 'user-1',
    name: 'Usuario Demo',
    email: 'demo@hatomi.app',
  }
  
  return {
    user: mockUser, // For milk module
    currentUser: mockUser, // For reproduction module (backward compatibility)
  }
}
