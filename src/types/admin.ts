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
