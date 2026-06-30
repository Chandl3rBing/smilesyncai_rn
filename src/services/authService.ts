// src/services/authService.ts

/**
 * MOCK FIREBASE AUTHENTICATION SERVICE
 * Simulates async login flows.
 */

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface UserSession {
  uid: string;
  email: string;
  displayName: string;
  role?: 'student' | 'patient';
}

export const AuthService = {
  async signInWithGoogle(): Promise<UserSession> {
    await delay(1200); // Simulate OAuth popup & network
    return {
      uid: 'user_998',
      email: 'doctor.test@smilesync.ai',
      displayName: 'Dr. Test User',
    };
  },
  
  async signOut(): Promise<void> {
    await delay(500);
  }
};
