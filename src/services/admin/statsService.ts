import { supabase } from '@/integrations/supabase/client';
import type { DashboardStats } from '@/types/admin';

export const statsService = {
  async getDashboardStats(): Promise<DashboardStats> {
    const [usersResult, plantsResult, activitiesResult, completedResult] = await Promise.all([
      supabase.from('profiles').select('id', { count: 'exact', head: true }),
      supabase.from('plants').select('id', { count: 'exact', head: true }),
      supabase.from('activities').select('id', { count: 'exact', head: true }),
      supabase.from('completed_activities').select('id', { count: 'exact', head: true }),
    ]);

    return {
      totalUsers: usersResult.count || 0,
      totalPlants: plantsResult.count || 0,
      totalActivities: activitiesResult.count || 0,
      completedActivities: completedResult.count || 0,
    };
  },
};
