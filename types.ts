
import type { User as FirebaseUser } from 'firebase/auth';

export interface DbUser {
  id: number;
  firebase_uid: string;
  username: string;
  email: string;
}

export interface AuthContextType {
  currentUser: FirebaseUser | null;
  dbUser: DbUser | null;
  isUnlocked: boolean;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  verifyPin: (pin: string) => Promise<boolean>;
  setDbUser: (user: DbUser | null) => void;
}

export interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
}
