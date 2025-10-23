
import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth, signInWithGooglePopup, signOut } from '../firebase/config';
import type { AuthContextType, DbUser } from '../types';
import { useNavigate } from 'react-router-dom';
import { checkUser, verifyPin as apiVerifyPin, registerUser } from '../services/api';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [dbUser, setDbUser] = useState<DbUser | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (!user) {
        setDbUser(null);
        setIsUnlocked(false);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    setLoading(true);
    try {
      const result = await signInWithGooglePopup();
      const user = result.user;
      const idToken = await user.getIdToken();

      // In a real app, this would be an API call.
      const { exists, user: existingDbUser } = await checkUser(user.uid);
      
      if (exists) {
        setDbUser(existingDbUser);
        navigate('/pin');
      } else {
        navigate('/register', { state: { email: user.email, idToken } });
      }
    } catch (error) {
      console.error("Error during Google sign-in:", error);
    } finally {
      setLoading(false);
    }
  };

  const signOutUser = async () => {
    await signOut(auth);
    setCurrentUser(null);
    setDbUser(null);
    setIsUnlocked(false);
    navigate('/login');
  };
  
  const verifyPin = async (pin: string): Promise<boolean> => {
    if (!currentUser) return false;
    
    try {
        const idToken = await currentUser.getIdToken();
        const { valid } = await apiVerifyPin(idToken, pin);
        if (valid) {
            setIsUnlocked(true);
            return true;
        }
        return false;
    } catch (error) {
        console.error("PIN verification failed:", error);
        return false;
    }
  };

  const value: AuthContextType = {
    currentUser,
    dbUser,
    isUnlocked,
    loading,
    signInWithGoogle,
    signOutUser,
    verifyPin,
    setDbUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
