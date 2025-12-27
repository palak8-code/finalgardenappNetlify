import { supabase } from '@/integrations/supabase/client';
import type { PlantType, CreatePlantTypeInput, UpdatePlantTypeInput } from '@/types/admin';

export const plantTypeService = {
  async getAll(): Promise<PlantType[]> {
    const { data, error } = await supabase
      .from('plant_types')
      .select('*')
      .order('name');

    if (error) throw new Error(error.message);
    return data || [];
  },

  async create(input: CreatePlantTypeInput): Promise<PlantType> {
    const { data, error } = await supabase
      .from('plant_types')
      .insert({ 
        name: input.name, 
        icon: input.icon || '🌱' 
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async update(id: string, input: UpdatePlantTypeInput): Promise<PlantType> {
    const { data, error } = await supabase
      .from('plant_types')
      .update(input)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('plant_types')
      .delete()
      .eq('id', id);

    if (error) throw new Error(error.message);
  },
};
