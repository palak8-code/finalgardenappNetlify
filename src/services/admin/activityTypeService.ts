import { supabase } from '@/integrations/supabase/client';
import type { ActivityType, CreateActivityTypeInput, UpdateActivityTypeInput } from '@/types/admin';

export const activityTypeService = {
  async getAll(): Promise<ActivityType[]> {
    const { data, error } = await supabase
      .from('activity_types')
      .select('*')
      .order('name');

    if (error) throw new Error(error.message);
    return data || [];
  },

  async create(input: CreateActivityTypeInput): Promise<ActivityType> {
    const { data, error } = await supabase
      .from('activity_types')
      .insert({ 
        name: input.name, 
        icon: input.icon || '💧',
        color: input.color || 'blue'
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async update(id: string, input: UpdateActivityTypeInput): Promise<ActivityType> {
    const { data, error } = await supabase
      .from('activity_types')
      .update(input)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('activity_types')
      .delete()
      .eq('id', id);

    if (error) throw new Error(error.message);
  },
};
