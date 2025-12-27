/**
 * User Profile Hook
 * 
 * Fetches and manages the current user's profile data from Supabase.
 * Provides access to name, email, and other profile fields.
 * 
 * @module hooks/useUserProfile
 */

import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

/**
 * User profile data structure
 */
interface UserProfile {
  id: string;
  user_id: string;
  email: string;
  name: string | null;
  phone_number: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * Return type for useUserProfile hook
 */
interface UseUserProfileReturn {
  /** User's profile data */
  profile: UserProfile | null;
  /** Whether profile is being loaded */
  isLoading: boolean;
  /** Error message if fetch failed */
  error: string | null;
  /** Refetch profile data */
  refetch: () => Promise<void>;
}

/**
 * User Profile Hook
 * 
 * Fetches the current authenticated user's profile from the database.
 * Automatically refetches when the user changes.
 * 
 * @returns Object containing profile data and loading state
 * 
 * @example
 * ```tsx
 * const { profile, isLoading } = useUserProfile();
 * 
 * if (profile) {
 *   console.log(`Welcome, ${profile.name}!`);
 * }
 * ```
 */
export const useUserProfile = (): UseUserProfileReturn => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetches the user's profile from Supabase
   */
  const fetchProfile = async (): Promise<void> => {
    if (!user) {
      setProfile(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (fetchError) {
        console.error('Error fetching profile:', fetchError);
        setError(fetchError.message);
        setProfile(null);
        return;
      }

      // If OAuth user doesn't have a profile row yet, create one on-the-fly
      if (!data) {
        const meta = (user.user_metadata || {}) as Record<string, any>;
        const nameFromMeta = (meta.name as string | undefined) ?? (meta.full_name as string | undefined) ?? null;

        const { data: created, error: createError } = await supabase
          .from('profiles')
          .insert({
            user_id: user.id,
            email: user.email || '',
            name: nameFromMeta,
          })
          .select('*')
          .single();

        if (createError) {
          console.error('Error creating profile:', createError);
          setError(createError.message);
          setProfile(null);
        } else {
          setProfile(created as UserProfile);
        }

        return;
      }

      setProfile(data as UserProfile);
    } catch (err) {
      console.error('Unexpected error fetching profile:', err);
      setError('Failed to load profile');
      setProfile(null);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Fetch profile when user changes
   */
  useEffect(() => {
    fetchProfile();
  }, [user?.id]);

  return {
    profile,
    isLoading,
    error,
    refetch: fetchProfile,
  };
};

export default useUserProfile;
