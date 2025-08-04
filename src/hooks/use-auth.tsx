
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { usePathname, useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  // signUpWithEmail: (email, password) => Promise<void>;
  // signInWithEmail: (email, password) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user for development when auth is disabled
const mockUser = {
  uid: 'dev-user',
  email: 'developer@hazy.com',
  displayName: 'Dev User',
  photoURL: 'https://placehold.co/100x100.png',
} as User;


export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(mockUser); // Start with mock user
  const [loading, setLoading] = useState(false); // Set loading to false initially
  const router = useRouter();
  const pathname = usePathname();

  // The original onAuthStateChanged is commented out to disable real auth
  /*
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  */

  // The original redirection logic is commented out
  /*
  useEffect(() => {
    if (!loading && !user && pathname !== '/login') {
      router.push('/login');
    }
    if (!loading && user && pathname === '/login') {
      router.push('/');
    }
  }, [user, loading, pathname, router]);
  */

  const signInWithGoogle = async () => {
    // This will now just set the mock user
    console.log("signInWithGoogle called, setting mock user.");
    setUser(mockUser);
    router.push('/');
  };

  /*
  const signUpWithEmail = async (email, password) => {
    // Implement sign up with createUserWithEmailAndPassword
  }

  const signInWithEmail = async (email, password) => {
    // Implement sign in with signInWithEmailAndPassword
  }
  */

  const logout = async () => {
     // This will now clear the mock user
    console.log("logout called, clearing mock user.");
    setUser(null);
    // In a real scenario, you'd redirect. Here we just clear the user.
    // router.push('/login');
  };
  
  const value = { 
    user, 
    loading, 
    signInWithGoogle,
    // signUpWithEmail,
    // signInWithEmail,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
