import { supabase } from '@/integrations/supabase/client';
import type { UserProfile } from '@/types/admin';

export const userService = {
  async getAllUsers(): Promise<UserProfile[]> {
    // Fetch profiles
    const { data: profiles, error: profilesError } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (profilesError) {
      throw new Error(profilesError.message);
    }

    // Fetch admin roles
    const { data: adminRoles } = await supabase
      .from('user_roles')
      .select('user_id')
      .eq('role', 'admin');

    const adminUserIds = new Set(adminRoles?.map(r => r.user_id) || []);

    return profiles?.map(profile => ({
      ...profile,
      isAdmin: adminUserIds.has(profile.user_id),
    })) || [];
  },

  async toggleAdminRole(userId: string, isCurrentlyAdmin: boolean): Promise<void> {
    if (isCurrentlyAdmin) {
      // Remove admin role
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('user_id', userId)
        .eq('role', 'admin');

      if (error) throw new Error(error.message);
    } else {
      // Add admin role
      const { error } = await supabase
        .from('user_roles')
        .insert({ user_id: userId, role: 'admin' });

      if (error) throw new Error(error.message);
    }
  },

  async deleteUser(userId: string): Promise<void> {
    const { error } = await supabase
      .from('profiles')
      .delete()
      .eq('user_id', userId);

    if (error) throw new Error(error.message);
  },
};
