import { Calendar, Clock, Repeat, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Activity } from '@/hooks/useGardenStore';
import { frequencyOptions } from '@/lib/gardenData';

interface ActivityCardProps {
  activity: Activity;
  onDelete?: (id: string) => void;
}

export function ActivityCard({ activity, onDelete }: ActivityCardProps) {
  const frequency = frequencyOptions.find(f => f.value === activity.frequency);

  return (
    <div className="group relative bg-card rounded-xl p-4 shadow-soft hover:shadow-lifted transition-all duration-300 border border-border/50 animate-grow">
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
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Repeat className="h-3.5 w-3.5" />
              {frequency?.label}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(activity.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {activity.start_time}
            </span>
          </div>
        </div>
        
        {onDelete && (
          <Button
            variant="ghost"
            size="icon"
            className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive shrink-0"
            onClick={() => onDelete(activity.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
