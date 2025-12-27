import { Calendar, Clock, Repeat, CheckCircle2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Activity } from '@/hooks/useGardenStore';
import { frequencyOptions } from '@/lib/gardenData';

interface UpcomingActivityCardProps {
  activity: Activity;
  nextDue: Date;
  onMarkDone: (activityId: string) => void;
  onDelete: (activityId: string) => void;
}

export function UpcomingActivityCard({ activity, nextDue, onMarkDone, onDelete }: UpcomingActivityCardProps) {
  const frequency = frequencyOptions.find(f => f.value === activity.frequency);
  const now = new Date();
  const isOverdue = nextDue <= now;
  const isDueToday = nextDue.toDateString() === now.toDateString();

  const formatDueDate = () => {
    if (isOverdue) return 'Overdue';
    if (isDueToday) return 'Today';
    
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (nextDue.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    
    return nextDue.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className={`group relative bg-card rounded-xl p-4 shadow-soft hover:shadow-lifted transition-all duration-300 border animate-grow ${
      isOverdue ? 'border-destructive/50 bg-destructive/5' : 'border-border/50'
    }`}>
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-garden-water/20 flex items-center justify-center text-2xl shrink-0">
          {activity.plantIcon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground">{activity.plantName}</h3>
          
          <div className="flex flex-wrap gap-1.5 mt-2">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs">
              <span>{activity.activityIcon}</span>
              <span>{activity.activityName}</span>
            </span>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
              isOverdue 
                ? 'bg-destructive/10 text-destructive' 
                : isDueToday 
                  ? 'bg-accent/10 text-accent' 
                  : 'bg-muted text-muted-foreground'
            }`}>
              <Calendar className="h-3 w-3" />
              {formatDueDate()}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Repeat className="h-3.5 w-3.5" />
              {frequency?.label}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {activity.start_time}
            </span>
          </div>
        </div>
        
        <div className="flex flex-col gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={() => onMarkDone(activity.id)}
          >
            <CheckCircle2 className="h-4 w-4" />
            Done
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-destructive hover:bg-destructive/10"
            onClick={() => onDelete(activity.id)}
          >
            <Trash2 className="h-4 w-4" />
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}