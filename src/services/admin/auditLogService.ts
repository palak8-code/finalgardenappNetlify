import { supabase } from '@/integrations/supabase/client';
import type { AuditLog, CreateAuditLogInput } from '@/types/admin';
import type { Json } from '@/integrations/supabase/types';

export const auditLogService = {
  async getAll(): Promise<AuditLog[]> {
    const { data, error } = await supabase
      .from('audit_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) {
      throw new Error(error.message);
    }

    return (data || []).map(log => ({
      ...log,
      details: log.details as Record<string, unknown> | null,
    }));
  },

  async create(input: CreateAuditLogInput): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    const { error } = await supabase
      .from('audit_logs')
      .insert([{
        user_id: user.id,
        action: input.action,
        entity_type: input.entity_type,
        entity_id: input.entity_id || null,
        details: (input.details || null) as Json,
      }]);

    if (error) {
      throw new Error(error.message);
    }
  },
};
