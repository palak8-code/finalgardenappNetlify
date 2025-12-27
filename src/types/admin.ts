// Dashboard Statistics
export interface DashboardStats {
  totalUsers: number;
  totalPlants: number;
  totalActivities: number;
  completedActivities: number;
}

// User Profile with admin status
export interface UserProfile {
  id: string;
  user_id: string;
  email: string;
  phone_number: string | null;
  created_at: string;
  isAdmin: boolean;
}

// Plant Type
export interface PlantType {
  id: string;
  name: string;
  icon: string;
  recommended_activities: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface CreatePlantTypeInput {
  name: string;
  icon?: string;
}

export interface UpdatePlantTypeInput {
  name?: string;
  icon?: string;
}

// Activity Type
export interface ActivityType {
  id: string;
  name: string;
  icon: string;
  color: string;
  created_at: string;
  updated_at: string;
}

export interface CreateActivityTypeInput {
  name: string;
  icon?: string;
  color?: string;
}

export interface UpdateActivityTypeInput {
  name?: string;
  icon?: string;
  color?: string;
}

// Audit Log
export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  details: Record<string, unknown> | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface CreateAuditLogInput {
  action: string;
  entity_type: string;
  entity_id?: string;
  details?: Record<string, unknown>;
}

// Activity Log
export type ActivityStatus = 'scheduled' | 'completed' | 'pending';

export interface ActivityLog {
  id: string;
  user_id: string;
  activity_id: string;
  status: ActivityStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}
