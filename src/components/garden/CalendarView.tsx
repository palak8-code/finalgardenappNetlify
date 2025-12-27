import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Plant, Activity, CompletedActivity } from '@/hooks/useGardenStore';

interface CalendarViewProps {
  plants: Plant[];
  activities: Activity[];
  completedActivities: CompletedActivity[];
  onClose: () => void;
}

export function CalendarView({ plants, activities, completedActivities, onClose }: CalendarViewProps) {
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [selectedPlantId, setSelectedPlantId] = useState<string>('all');

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const calendarData = useMemo(() => {
    const year = selectedMonth.getFullYear();
    const month = selectedMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    // Filter completed activities by month
    const filteredCompleted = completedActivities.filter(c => {
      const completedDate = new Date(c.completed_at);
      return completedDate.getMonth() === month && completedDate.getFullYear() === year;
    });

    // Filter scheduled activities by plant
    const filteredScheduled = activities.filter(a => {
      const matchesPlant = selectedPlantId === 'all' || a.plant_id === selectedPlantId;
      return matchesPlant;
    });

    // Group completed by date
    const completedByDate: Record<number, CompletedActivity[]> = {};
    filteredCompleted.forEach(activity => {
      const date = new Date(activity.completed_at).getDate();
      if (!completedByDate[date]) completedByDate[date] = [];
      completedByDate[date].push(activity);
    });

    // Calculate scheduled for this month
    const scheduledByDate: Record<number, Activity[]> = {};
    filteredScheduled.forEach(activity => {
      const startDate = new Date(activity.start_date);
      if (startDate.getMonth() === month && startDate.getFullYear() === year) {
        const date = startDate.getDate();
        if (!scheduledByDate[date]) scheduledByDate[date] = [];
        scheduledByDate[date].push(activity);
      }
    });

    return {
      year,
      month,
      daysInMonth,
      startingDayOfWeek,
      scheduledByDate,
      completedByDate,
      filteredCompleted,
    };
  }, [selectedMonth, selectedPlantId, activities, completedActivities]);

  const navigateMonth = (direction: 'prev' | 'next') => {
    setSelectedMonth(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const today = new Date();
  const isToday = (day: number) => 
    day === today.getDate() && 
    calendarData.month === today.getMonth() && 
    calendarData.year === today.getFullYear();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card rounded-2xl shadow-lifted w-full max-w-2xl max-h-[90vh] overflow-hidden animate-grow">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <CalendarIcon className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-xl font-display font-semibold">Activity Calendar</h2>
          </div>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            {/* Month Navigation */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={() => navigateMonth('prev')}>
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <span className="font-display font-semibold text-lg min-w-[160px] text-center">
                {selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>
              <Button variant="ghost" size="icon" onClick={() => navigateMonth('next')}>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>

            {/* Plant Filter */}
            <Select value={selectedPlantId} onValueChange={setSelectedPlantId}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Plants" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Plants</SelectItem>
                {plants.map(plant => (
                  <SelectItem key={plant.id} value={plant.id}>
                    <div className="flex items-center gap-2">
                      <span>{plant.icon}</span>
                      <span>{plant.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Calendar Grid */}
          <div className="bg-secondary/30 rounded-xl p-4 mb-6">
            {/* Day names */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {dayNames.map(day => (
                <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar days */}
            <div className="grid grid-cols-7 gap-1">
              {/* Empty cells for days before the 1st */}
              {Array.from({ length: calendarData.startingDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}

              {/* Days of the month */}
              {Array.from({ length: calendarData.daysInMonth }).map((_, i) => {
                const day = i + 1;
                const completed = calendarData.completedByDate[day];
                const scheduled = calendarData.scheduledByDate[day];
                const hasCompleted = !!completed;
                const hasScheduled = !!scheduled;
                const isTodayCell = isToday(day);

                return (
                  <div
                    key={day}
                    className={`
                      aspect-square rounded-lg p-1 flex flex-col items-center justify-center text-sm transition-all
                      ${isTodayCell ? 'bg-garden-water/20 ring-2 ring-garden-water font-bold' : ''}
                      ${hasCompleted ? 'bg-primary/10 text-primary font-semibold' : ''}
                      ${hasScheduled && !hasCompleted ? 'bg-accent/10' : ''}
                      ${!hasCompleted && !hasScheduled && !isTodayCell ? 'hover:bg-secondary' : ''}
                    `}
                    title={
                      completed 
                        ? `${completed.length} completed` 
                        : scheduled 
                          ? `${scheduled.length} scheduled`
                          : undefined
                    }
                  >
                    <span>{day}</span>
                    {(hasCompleted || hasScheduled) && (
                      <div className="flex gap-0.5 mt-0.5">
                        {hasCompleted && (
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                        {hasScheduled && (
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span>Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent" />
              <span>Scheduled</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded border-2 border-garden-water bg-garden-water/20" />
              <span>Today</span>
            </div>
          </div>

          {/* Completed Activities List */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-3">
              Completed This Month ({calendarData.filteredCompleted.length})
            </h3>
            
            {calendarData.filteredCompleted.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <CalendarIcon className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No completed activities this month</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {calendarData.filteredCompleted
                  .sort((a, b) => new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime())
                  .map(activity => (
                    <div 
                      key={activity.id}
                      className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg"
                    >
                      <span className="text-xl">{activity.plantIcon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{activity.plantName}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <span>{activity.activityIcon}</span>
                          <span>{activity.activityName}</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-medium">
                          {new Date(activity.completed_at).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(activity.completed_at).toLocaleTimeString('en-US', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </div>
                      </div>
                      <Check className="h-4 w-4 text-primary shrink-0" />
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
