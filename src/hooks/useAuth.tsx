/**
 * Authentication Hook and Provider
 * 
 * Provides authentication state management using Supabase Auth.
 * Supports email/password and OAuth authentication methods.
 * 
 * Features:
 * - Session persistence across page reloads
 * - Automatic token refresh
 * - Admin role detection
 * - OAuth provider support (Google, etc.)
 * 
 * @module hooks/useAuth
 */

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
/**
 * Authentication Context Type Definition
 * 
 * Defines the shape of the authentication context available
 * throughout the application via the useAuth hook.
 */
interface AuthContextType {
  /** Currently authenticated user object or null */
  user: User | null;
  /** Current session object containing tokens or null */
  session: Session | null;
  /** Whether authentication state is being loaded */
  isLoading: boolean;
  /** Whether current user has admin role */
  isAdmin: boolean;
  /** Sign up with email, password, and optional name */
  signUp: (email: string, password: string, name?: string) => Promise<{ error: Error | null }>;
  /** Sign in with email and password */
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  /** Sign out the current user */
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        setIsLoading(false);

        // Defer admin check with setTimeout
        if (session?.user) {
          setTimeout(() => {
            checkAdminRole(session.user.id);
          }, 0);
        } else {
          setIsAdmin(false);
        }
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setIsLoading(false);
      
      if (session?.user) {
        checkAdminRole(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  /**
   * Checks if user has admin role
   * 
   * Queries the user_roles table to determine if the user
   * has been assigned the 'admin' role.
   * 
   * @param userId - UUID of the user to check
   * @returns Promise<void>
   */
  const checkAdminRole = async (userId: string): Promise<void> => {
    const { data, error } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', userId)
      .eq('role', 'admin')
      .maybeSingle();

    if (!error && data) {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  };

  /**
   * Signs up a new user with email, password, and optional name
   * 
   * Creates a new user account using Supabase Auth.
   * Automatically creates a profile entry via database trigger.
   * Name is passed as user metadata and stored in the profile.
   * 
   * @param email - User's email address
   * @param password - User's chosen password (min 6 characters)
   * @param name - Optional user's display name
   * @returns Promise with error object or null on success
   */
  const signUp = async (
    email: string, 
    password: string, 
    name?: string
  ): Promise<{ error: Error | null }> => {
    const redirectUrl = `${window.location.origin}/`;
    
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          name: name || null,
        },
      },
    });
    
    return { error: error as Error | null };
  };

  /**
   * Signs in an existing user with email and password
   * 
   * Authenticates user credentials against Supabase Auth.
   * On success, updates the session and user state.
   * 
   * @param email - User's email address
   * @param password - User's password
   * @returns Promise with error object or null on success
   */
  const signIn = async (email: string, password: string): Promise<{ error: Error | null }> => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    return { error: error as Error | null };
  };

  /**
   * Signs out the current user
   * 
   * IMPORTANT: Sometimes the backend session record may already be gone ("session_not_found").
   * In that case, we still must clear local auth storage so the user is fully logged out.
   * 
   * @returns Promise<void>
   */
  const signOut = async (): Promise<void> => {
    // Clear React state immediately for snappy UX
    setUser(null);
    setSession(null);
    setIsAdmin(false);

    // Force-clear any persisted auth tokens FIRST
    try {
      for (const key of Object.keys(window.localStorage)) {
        if (key.startsWith('sb-') && key.endsWith('-auth-token')) {
          window.localStorage.removeItem(key);
        }
      }
    } catch {
      // ignore storage errors
    }

    // Then attempt normal signout (ignore errors since we've already cleared local state)
    try {
      await supabase.auth.signOut({ scope: 'local' });
    } catch {
      // Ignore - local state is already cleared
    }
  };

  return (
    <AuthContext.Provider value={{ user, session, isLoading, isAdmin, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
