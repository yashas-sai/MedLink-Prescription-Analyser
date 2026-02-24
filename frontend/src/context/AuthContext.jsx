import { createContext, useContext, useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID
};

// Validate Firebase config
const requiredFirebaseKeys = ['apiKey', 'authDomain', 'projectId'];
const missingKeys = requiredFirebaseKeys.filter(key => !firebaseConfig[key]);

if (missingKeys.length > 0) {
  console.error('❌ Missing Firebase configuration:', missingKeys.join(', '));
  console.error('Please set VITE_FIREBASE_* environment variables');
}

let app;
let auth;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  console.log('✓ Firebase initialized successfully');
} catch (error) {
  console.error('❌ Failed to initialize Firebase:', error.message);
}

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);
  const [error, setError] = useState(null);

  async function login(email, password) {
    if (!auth) {
      throw new Error('Firebase is not initialized');
    }
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const idToken = await userCredential.user.getIdToken();
    setToken(idToken);
    return userCredential;
  }

  async function logout() {
    setToken(null);
    if (auth) {
      return signOut(auth);
    }
  }

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      setError('Firebase not initialized');
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          const idToken = await user.getIdToken();
          setToken(idToken);
        } catch (err) {
          console.error('Failed to get ID token:', err);
          setError('Failed to authenticate');
        }
      }
      setLoading(false);
    }, (error) => {
      console.error('Auth error:', error);
      setError('Authentication error');
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    token,
    login,
    logout,
    error
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}