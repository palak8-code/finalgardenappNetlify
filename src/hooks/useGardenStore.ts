import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { usePushNotifications } from '@/hooks/usePushNotifications';

export interface Plant {
  id: string;
  name: string;
  plant_type_id: string | null;
  typeName: string;
  icon: string;
  created_at: string;
}

export interface Activity {
  id: string;
  plant_id: string;
  activity_type_id: string;
  frequency: string;
  start_date: string;
  start_time: string;
  last_triggered: string | null;
  created_at: string;
  // Joined data
  plantName?: string;
  plantIcon?: string;
  activityName?: string;
  activityIcon?: string;
}

export interface PlantType {
  id: string;
  name: string;
  icon: string;
}

export interface ActivityType {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface CompletedActivity {
  id: string;
  activity_id: string;
  completed_at: string;
  plantName: string;
  plantIcon: string;
  activityName: string;
  activityIcon: string;
}

export interface Notification {
  id: string;
  activityId: string;
  plantId: string;
  plantName: string;
  plantIcon: string;
  activityName: string;
  activityIcon: string;
  timestamp: string;
  snoozedUntil?: string;
}

const frequencyDays: Record<string, number> = {
  daily: 1,
  every_2_days: 2,
  every_3_days: 3,
  every_4_days: 4,
  every_5_days: 5,
  every_6_days: 6,
  every_7_days: 7,
  every_8_days: 8,
  every_9_days: 9,
  every_10_days: 10,
  every_11_days: 11,
  every_12_days: 12,
  every_13_days: 13,
  every_14_days: 14,
  every_15_days: 15,
  // Legacy values for backwards compatibility
  weekly: 7,
  biweekly: 14,
  monthly: 30,
};

export function useGardenStore() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { isEnabled: pushEnabled, showNotification: showPushNotification } = usePushNotifications();
  
  const [plants, setPlants] = useState<Plant[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [completedActivities, setCompletedActivities] = useState<CompletedActivity[]>([]);
  const [plantTypes, setPlantTypes] = useState<PlantType[]>([]);
  const [activityTypes, setActivityTypes] = useState<ActivityType[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const notificationsRef = useRef<Notification[]>([]);
  const markDoneInFlightRef = useRef<Set<string>>(new Set());
  const pushSentRef = useRef<Set<string>>(new Set()); // Track which notifications already triggered push

  useEffect(() => {
    notificationsRef.current = notifications;
  }, [notifications]);

  // Fetch plant types (reference data)
  const fetchPlantTypes = useCallback(async () => {
    const { data, error } = await supabase
      .from('plant_types')
      .select('id, name, icon')
      .order('name');
    
    if (!error && data) {
      setPlantTypes(data);
    }
  }, []);

  // Fetch activity types (reference data)
  const fetchActivityTypes = useCallback(async () => {
    const { data, error } = await supabase
      .from('activity_types')
      .select('id, name, icon, color')
      .order('name');
    
    if (!error && data) {
      setActivityTypes(data);
    }
  }, []);

  // Fetch user's plants
  const fetchPlants = useCallback(async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('plants')
      .select(`
        id,
        name,
        plant_type_id,
        created_at,
        plant_types (name, icon)
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      const mappedPlants: Plant[] = data.map((p: any) => ({
        id: p.id,
        name: p.name,
        plant_type_id: p.plant_type_id,
        typeName: p.plant_types?.name || 'Unknown',
        icon: p.plant_types?.icon || '🌱',
        created_at: p.created_at,
      }));
      setPlants(mappedPlants);
    }
  }, [user]);

  // Fetch user's activities
  const fetchActivities = useCallback(async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('activities')
      .select(`
        id,
        plant_id,
        activity_type_id,
        frequency,
        start_date,
        start_time,
        last_triggered,
        created_at,
        plants (name, plant_types (icon)),
        activity_types (name, icon)
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      const mappedActivities: Activity[] = data.map((a: any) => ({
        id: a.id,
        plant_id: a.plant_id,
        activity_type_id: a.activity_type_id,
        frequency: a.frequency,
        start_date: a.start_date,
        start_time: a.start_time,
        last_triggered: a.last_triggered,
        created_at: a.created_at,
        plantName: a.plants?.name || 'Unknown',
        plantIcon: a.plants?.plant_types?.icon || '🌱',
        activityName: a.activity_types?.name || 'Unknown',
        activityIcon: a.activity_types?.icon || '💧',
      }));
      setActivities(mappedActivities);
    }
  }, [user]);

  // Fetch completed activities
  const fetchCompletedActivities = useCallback(async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('completed_activities')
      .select(`
        id,
        activity_id,
        completed_at,
        activities (
          plants (name, plant_types (icon)),
          activity_types (name, icon)
        )
      `)
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false });

    if (!error && data) {
      const mapped: CompletedActivity[] = data.map((c: any) => ({
        id: c.id,
        activity_id: c.activity_id,
        completed_at: c.completed_at,
        plantName: c.activities?.plants?.name || 'Unknown',
        plantIcon: c.activities?.plants?.plant_types?.icon || '🌱',
        activityName: c.activities?.activity_types?.name || 'Unknown',
        activityIcon: c.activities?.activity_types?.icon || '💧',
      }));

      // De-dupe entries caused by rapid double-submits (same activity within the same minute)
      const unique = new Map<string, CompletedActivity>();
      for (const item of mapped) {
        const minuteKey = new Date(item.completed_at).toISOString().slice(0, 16);
        const key = `${item.activity_id}_${minuteKey}`;
        if (!unique.has(key)) unique.set(key, item);
      }

      setCompletedActivities(Array.from(unique.values()));
    }
  }, [user]);

  // Load initial data
  useEffect(() => {
    const loadData = async () => {
      await Promise.all([
        fetchPlantTypes(),
        fetchActivityTypes(),
      ]);
      
      if (user) {
        await Promise.all([
          fetchPlants(),
          fetchActivities(),
          fetchCompletedActivities(),
        ]);
      }
      
      setIsLoaded(true);
    };

    loadData();
  }, [user, fetchPlantTypes, fetchActivityTypes, fetchPlants, fetchActivities, fetchCompletedActivities]);

  // Check notifications
  useEffect(() => {
    if (!isLoaded || !user || activities.length === 0) return;

    const checkNotifications = () => {
      const now = new Date();
      const existing = notificationsRef.current;
      const newNotifications: Notification[] = [];

      activities.forEach((activity) => {
        const activityDateTime = new Date(`${activity.start_date}T${activity.start_time}`);

        // Check if already notified
        const existingNotification = existing.find((n) => n.activityId === activity.id);
        if (existingNotification?.snoozedUntil) {
          const snoozedUntil = new Date(existingNotification.snoozedUntil);
          if (now < snoozedUntil) return;
        }

        // Calculate next due time
        let nextDue = new Date(activityDateTime);
        if (activity.last_triggered) {
          const lastTriggered = new Date(activity.last_triggered);
          const days = frequencyDays[activity.frequency] || 1;
          nextDue = new Date(lastTriggered.getTime() + days * 24 * 60 * 60 * 1000);
          nextDue.setHours(activityDateTime.getHours(), activityDateTime.getMinutes(), 0, 0);
        }

        if (now >= nextDue && !existingNotification) {
          newNotifications.push({
            id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            activityId: activity.id,
            plantId: activity.plant_id,
            plantName: activity.plantName || 'Plant',
            plantIcon: activity.plantIcon || '🌱',
            activityName: activity.activityName || 'Activity',
            activityIcon: activity.activityIcon || '💧',
            timestamp: now.toISOString(),
          });
        }
      });

      if (newNotifications.length > 0) {
        setNotifications((prev) => {
          const seen = new Set(prev.map((n) => n.activityId));
          const merged = [...prev];
          for (const n of newNotifications) {
            if (!seen.has(n.activityId)) {
              seen.add(n.activityId);
              merged.push(n);
              
              // Trigger push notification if enabled and not already sent
              if (pushEnabled && !pushSentRef.current.has(n.activityId)) {
                pushSentRef.current.add(n.activityId);
                showPushNotification({
                  title: `${n.activityName} Reminder`,
                  body: `Time to ${n.activityName.toLowerCase()} your ${n.plantName}! ${n.plantIcon}`,
                  tag: n.activityId, // Prevents duplicate notifications
                });
              }
            }
          }
          return merged;
        });
      }
    };

    checkNotifications();
    const interval = setInterval(checkNotifications, 30000);
    return () => clearInterval(interval);
  }, [isLoaded, user, activities, pushEnabled, showPushNotification]);

  const addPlant = useCallback(async (name: string, plantTypeId: string) => {
    if (!user) return;

    const { data, error } = await supabase
      .from('plants')
      .insert({
        name,
        plant_type_id: plantTypeId,
        user_id: user.id,
      })
      .select()
      .single();

    if (error) {
      toast({
        title: 'Error adding plant',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      fetchPlants();
      return data;
    }
  }, [user, fetchPlants, toast]);

  const deletePlant = useCallback(async (plantId: string) => {
    const { error } = await supabase
      .from('plants')
      .delete()
      .eq('id', plantId);

    if (error) {
      toast({
        title: 'Error deleting plant',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      setPlants(prev => prev.filter(p => p.id !== plantId));
      setActivities(prev => prev.filter(a => a.plant_id !== plantId));
      setNotifications(prev => prev.filter(n => n.plantId !== plantId));
    }
  }, [toast]);

  // Add multiple activities (one row per activity type)
  const addActivities = useCallback(async (
    plantId: string,
    activityTypeIds: string[],
    frequency: string,
    startDate: string,
    startTime: string
  ) => {
    if (!user || activityTypeIds.length === 0) return;

    const inserts = activityTypeIds.map(activityTypeId => ({
      plant_id: plantId,
      activity_type_id: activityTypeId,
      frequency,
      start_date: startDate,
      start_time: startTime,
      user_id: user.id,
    }));

    const { error } = await supabase
      .from('activities')
      .insert(inserts);

    if (error) {
      toast({
        title: 'Error adding activities',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      fetchActivities();
    }
  }, [user, fetchActivities, toast]);

  const deleteActivity = useCallback(async (activityId: string) => {
    const { error } = await supabase
      .from('activities')
      .delete()
      .eq('id', activityId);

    if (error) {
      toast({
        title: 'Error deleting activity',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      setActivities(prev => prev.filter(a => a.id !== activityId));
      setNotifications(prev => prev.filter(n => n.activityId !== activityId));
    }
  }, [toast]);

  const snoozeNotification = useCallback((notificationId: string, minutes: number = 30) => {
    const snoozedUntil = new Date(Date.now() + minutes * 60 * 1000).toISOString();
    setNotifications(prev =>
      prev.map(n => n.id === notificationId ? { ...n, snoozedUntil } : n)
    );
  }, []);

  const markNotificationDone = useCallback(async (notificationId: string) => {
    const notification = notificationsRef.current.find((n) => n.id === notificationId);
    if (!notification || !user) return;

    if (markDoneInFlightRef.current.has(notification.activityId)) return;
    markDoneInFlightRef.current.add(notification.activityId);

    const nowIso = new Date().toISOString();

    try {
      // Update last_triggered on the activity
      await supabase
        .from('activities')
        .update({ last_triggered: nowIso })
        .eq('id', notification.activityId);

      // Prevent duplicate "completed" records caused by rapid double clicks
      const sinceIso = new Date(Date.now() - 2 * 60 * 1000).toISOString();
      const { data: existingCompleted } = await supabase
        .from('completed_activities')
        .select('id')
        .eq('user_id', user.id)
        .eq('activity_id', notification.activityId)
        .gte('completed_at', sinceIso)
        .order('completed_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!existingCompleted) {
        await supabase
          .from('completed_activities')
          .insert({
            activity_id: notification.activityId,
            user_id: user.id,
          });
      }

      // Remove notification + optimistically update activity to avoid it being re-created
      setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
      setActivities((prev) =>
        prev.map((a) => (a.id === notification.activityId ? { ...a, last_triggered: nowIso } : a))
      );

      fetchCompletedActivities();
    } finally {
      markDoneInFlightRef.current.delete(notification.activityId);
    }
  }, [user, fetchCompletedActivities]);

const dismissNotification = useCallback((notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  }, []);

  // Mark any activity as done (for upcoming activities, not just notifications)
  const markActivityDone = useCallback(async (activityId: string) => {
    if (!user) return;

    if (markDoneInFlightRef.current.has(activityId)) return;
    markDoneInFlightRef.current.add(activityId);

    const nowIso = new Date().toISOString();

    try {
      // Update last_triggered on the activity
      await supabase
        .from('activities')
        .update({ last_triggered: nowIso })
        .eq('id', activityId);

      // Prevent duplicate "completed" records caused by rapid double clicks
      const sinceIso = new Date(Date.now() - 2 * 60 * 1000).toISOString();
      const { data: existingCompleted } = await supabase
        .from('completed_activities')
        .select('id')
        .eq('user_id', user.id)
        .eq('activity_id', activityId)
        .gte('completed_at', sinceIso)
        .order('completed_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!existingCompleted) {
        await supabase
          .from('completed_activities')
          .insert({
            activity_id: activityId,
            user_id: user.id,
          });
      }

      // Remove any notification for this activity + optimistically update activity
      setNotifications((prev) => prev.filter((n) => n.activityId !== activityId));
      setActivities((prev) =>
        prev.map((a) => (a.id === activityId ? { ...a, last_triggered: nowIso } : a))
      );

      fetchCompletedActivities();
    } finally {
      markDoneInFlightRef.current.delete(activityId);
    }
  }, [user, fetchCompletedActivities]);

  return {
    plants,
    activities,
    completedActivities,
    plantTypes,
    activityTypes,
    notifications,
    isLoaded,
    addPlant,
    deletePlant,
    addActivities,
    deleteActivity,
    snoozeNotification,
    markNotificationDone,
    dismissNotification,
    markActivityDone,
    refetchPlants: fetchPlants,
    refetchActivities: fetchActivities,
  };
}
