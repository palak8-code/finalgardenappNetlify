import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Plus, Calendar, Bell, Sprout, Droplets, LogOut, Settings, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGardenStore } from '@/hooks/useGardenStore';
import { useAuth } from '@/hooks/useAuth';
import { useUserProfile } from '@/hooks/useUserProfile';
import { PlantCard } from '@/components/garden/PlantCard';
import { ActivityCard } from '@/components/garden/ActivityCard';
import { NotificationCard } from '@/components/garden/NotificationCard';
import { AddPlantModal } from '@/components/garden/AddPlantModal';
import { AddActivityModal } from '@/components/garden/AddActivityModal';
import { CalendarView } from '@/components/garden/CalendarView';
import { UpcomingActivityCard } from '@/components/garden/UpcomingActivityCard';
import { EmptyState } from '@/components/garden/EmptyState';
import { WelcomeBanner } from '@/components/garden/WelcomeBanner';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, isLoading: authLoading, isAdmin, signOut } = useAuth();
  const { profile } = useUserProfile();
  const {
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
  } = useGardenStore();

  const [showAddPlant, setShowAddPlant] = useState(false);
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  // Redirect to auth if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [authLoading, user, navigate]);

  const handleAddPlant = async (name: string, plantTypeId: string) => {
    await addPlant(name, plantTypeId);
    toast({
      title: "Plant added! 🌱",
      description: `${name} has been added to your garden.`,
    });
  };

  const handleDeletePlant = async (id: string) => {
    const plant = plants.find(p => p.id === id);
    await deletePlant(id);
    toast({
      title: "Plant removed",
      description: `${plant?.name} has been removed from your garden.`,
    });
  };

  const handleAddActivity = async (
    plantId: string,
    activityTypeIds: string[],
    frequency: string,
    startDate: string,
    startTime: string
  ) => {
    await addActivities(plantId, activityTypeIds, frequency, startDate, startTime);
    toast({
      title: "Activity scheduled! ✨",
      description: `${activityTypeIds.length} activities scheduled. You'll receive reminders.`,
    });
  };

  const handleDeleteActivity = async (id: string) => {
    await deleteActivity(id);
    toast({
      title: "Schedule removed",
      description: "Activity schedule has been removed.",
    });
  };

  const handleSnooze = (id: string) => {
    snoozeNotification(id, 30);
    toast({
      title: "Snoozed for 30 minutes",
      description: "We'll remind you again later.",
    });
  };

  const handleMarkDone = async (id: string) => {
    const notification = notifications.find(n => n.id === id);
    await markNotificationDone(id);
    toast({
      title: "Great job! 🎉",
      description: `${notification?.plantName} has been cared for.`,
    });
  };

  const handleMarkActivityDone = async (activityId: string) => {
    const activity = activities.find(a => a.id === activityId);
    await markActivityDone(activityId);
    toast({
      title: "Great job! 🎉",
      description: `${activity?.activityName} completed for ${activity?.plantName}.`,
    });
  };

  // Calculate upcoming activities with their next due dates (limited to next 5 days)
  const getUpcomingActivities = () => {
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
      weekly: 7,
      biweekly: 14,
      monthly: 30,
    };

    const now = new Date();
    const fiveDaysFromNow = new Date(now);
    fiveDaysFromNow.setDate(fiveDaysFromNow.getDate() + 5);
    fiveDaysFromNow.setHours(23, 59, 59, 999);

    return activities.map(activity => {
      const activityDateTime = new Date(`${activity.start_date}T${activity.start_time}`);
      let nextDue = new Date(activityDateTime);
      
      if (activity.last_triggered) {
        const lastTriggered = new Date(activity.last_triggered);
        const days = frequencyDays[activity.frequency] || 1;
        nextDue = new Date(lastTriggered.getTime() + days * 24 * 60 * 60 * 1000);
        nextDue.setHours(activityDateTime.getHours(), activityDateTime.getMinutes(), 0, 0);
      }
      
      return { activity, nextDue };
    })
    .filter(({ nextDue }) => nextDue <= fiveDaysFromNow) // Only show next 5 days
    .sort((a, b) => a.nextDue.getTime() - b.nextDue.getTime());
  };

  const upcomingActivities = getUpcomingActivities();

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  if (authLoading || !isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <Leaf className="h-12 w-12 text-primary animate-sway" />
          <p className="text-muted-foreground">Loading your garden...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="container max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-garden flex items-center justify-center shadow-soft">
                <Leaf className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-display font-bold text-foreground">Garden Care</h1>
                <p className="text-xs text-muted-foreground">Nurture your plants</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {notifications.length > 0 && (
                <div className="relative">
                  <Bell className="h-6 w-6 text-accent" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {notifications.length}
                  </span>
                </div>
              )}
              
              {isAdmin && (
                <Button variant="ghost" size="icon" onClick={() => navigate('/admin')}>
                  <Settings className="h-5 w-5" />
                </Button>
              )}
              
              <Button variant="ghost" size="icon" onClick={handleSignOut}>
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Welcome Banner with User Name */}
        <WelcomeBanner 
          userName={profile?.name || user?.user_metadata?.name || user?.user_metadata?.full_name} 
          userEmail={user?.email} 
        />
        {/* Notifications */}
        {notifications.length > 0 && (
          <section className="space-y-3 animate-fade-up">
            <h2 className="flex items-center gap-2 text-lg font-display font-semibold text-foreground">
              <Bell className="h-5 w-5 text-accent" />
              Care Reminders
            </h2>
            <div className="space-y-3">
              {notifications.map((notification, index) => (
                <div key={notification.id} style={{ animationDelay: `${index * 100}ms` }}>
                  <NotificationCard
                    notification={notification}
                    onSnooze={handleSnooze}
                    onDone={handleMarkDone}
                    onDismiss={dismissNotification}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Quick Action - Add Plant */}
        <Button
          variant="garden"
          size="lg"
          className="w-full h-auto py-4 flex gap-3 items-center justify-center"
          onClick={() => setShowAddPlant(true)}
        >
          <Plus className="h-6 w-6" />
          <span>Add Plant</span>
        </Button>

        {/* Calendar and Schedule Activity Buttons */}
        <section className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => setShowCalendar(true)}
          >
            <Calendar className="h-5 w-5" />
            View Calendar
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => plants.length > 0 ? setShowAddActivity(true) : toast({
              title: "Add a plant first",
              description: "You need at least one plant to schedule activities.",
            })}
          >
            <Plus className="h-5 w-5" />
            Schedule Activity
          </Button>
        </section>

        {/* My Plants */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-display font-semibold text-foreground">
              <Sprout className="h-5 w-5 text-primary" />
              My Plants
              <span className="text-sm font-normal text-muted-foreground">({plants.length})</span>
            </h2>
          </div>
          
          {plants.length === 0 ? (
            <div className="bg-card rounded-2xl border border-border shadow-soft">
              <EmptyState
                icon={Leaf}
                title="No plants yet"
                description="Add your first plant to start tracking care activities."
                actionLabel="Add Plant"
                onAction={() => setShowAddPlant(true)}
              />
            </div>
          ) : (
            <div className="space-y-3">
              {plants.map((plant, index) => (
                <div key={plant.id} style={{ animationDelay: `${index * 50}ms` }}>
                  <PlantCard plant={plant} onDelete={handleDeletePlant} />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Upcoming Activities */}
        <section className="space-y-3 pb-8">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-display font-semibold text-foreground">
              <Clock className="h-5 w-5 text-garden-water" />
              Upcoming Activities
              <span className="text-sm font-normal text-muted-foreground">({upcomingActivities.length})</span>
            </h2>
          </div>
          
          {upcomingActivities.length === 0 ? (
            <div className="bg-card rounded-2xl border border-border shadow-soft">
              <EmptyState
                icon={Calendar}
                title="No upcoming activities"
                description={plants.length === 0 
                  ? "Add a plant first, then schedule care activities."
                  : "Schedule watering, misting, or fertilizing for your plants."
                }
                actionLabel={plants.length > 0 ? "Schedule Activity" : undefined}
                onAction={plants.length > 0 ? () => setShowAddActivity(true) : undefined}
              />
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingActivities.map(({ activity, nextDue }, index) => (
                <div key={activity.id} style={{ animationDelay: `${index * 50}ms` }}>
                  <UpcomingActivityCard 
                    activity={activity} 
                    nextDue={nextDue}
                    onMarkDone={handleMarkActivityDone}
                    onDelete={handleDeleteActivity}
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Modals */}
      <AddPlantModal
        isOpen={showAddPlant}
        onClose={() => setShowAddPlant(false)}
        plantTypes={plantTypes}
        onAdd={handleAddPlant}
      />
      
      <AddActivityModal
        isOpen={showAddActivity}
        onClose={() => setShowAddActivity(false)}
        plants={plants}
        activityTypes={activityTypes}
        onAdd={handleAddActivity}
      />

      {showCalendar && (
        <CalendarView
          plants={plants}
          activities={activities}
          completedActivities={completedActivities}
          onClose={() => setShowCalendar(false)}
        />
      )}
    </div>
  );
};

export default Index;
