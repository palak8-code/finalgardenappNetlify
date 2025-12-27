import { Bell, Clock, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Notification } from '@/hooks/useGardenStore';

interface NotificationCardProps {
  notification: Notification;
  onSnooze: (id: string) => void;
  onDone: (id: string) => void;
  onDismiss: (id: string) => void;
}

export function NotificationCard({ notification, onSnooze, onDone, onDismiss }: NotificationCardProps) {
  return (
    <div className="relative bg-accent/10 border-2 border-accent rounded-xl p-4 shadow-soft animate-grow overflow-hidden">
      {/* Animated background pulse */}
      <div className="absolute inset-0 bg-accent/5 animate-pulse-soft" />
      
      <div className="relative">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-2xl shrink-0">
            {notification.plantIcon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-accent animate-pulse-soft" />
              <span className="text-xs font-medium text-accent uppercase tracking-wide">Care Reminder</span>
            </div>
            <h3 className="font-semibold text-foreground mt-1">{notification.plantName}</h3>
            
            <div className="flex flex-wrap gap-1.5 mt-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/20 text-foreground text-xs font-medium">
                <span>{notification.activityIcon}</span>
                <span>{notification.activityName}</span>
              </span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 text-muted-foreground hover:text-foreground"
            onClick={() => onDismiss(notification.id)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex gap-2 mt-4">
          <Button
            variant="secondary"
            size="sm"
            className="flex-1"
            onClick={() => onSnooze(notification.id)}
          >
            <Clock className="h-4 w-4" />
            Snooze 30m
          </Button>
          <Button
            variant="garden"
            size="sm"
            className="flex-1"
            onClick={() => onDone(notification.id)}
          >
            <Check className="h-4 w-4" />
            Mark Done
          </Button>
        </div>
      </div>
    </div>
  );
}
