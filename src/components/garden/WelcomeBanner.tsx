/**
 * WelcomeBanner Component
 * 
 * Displays a personalized welcome message to logged-in users.
 * Shows user's name with a friendly greeting based on time of day.
 * 
 * @module components/garden/WelcomeBanner
 */

import { useState, useEffect } from 'react';
import { Sparkles, Bell, BellOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePushNotifications } from '@/hooks/usePushNotifications';
import { useToast } from '@/hooks/use-toast';

/**
 * Props for WelcomeBanner component
 */
interface WelcomeBannerProps {
  /** User's display name */
  userName?: string | null;
  /** User's email (fallback when name is not available) */
  userEmail?: string;
}

/**
 * Gets a time-appropriate greeting
 * 
 * @returns string - Greeting based on current time of day
 */
const getTimeGreeting = (): string => {
  const hour = new Date().getHours();
  
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

/**
 * Extracts display name from email
 * 
 * @param email - User's email address
 * @returns string - Formatted name from email
 */
const getNameFromEmail = (email: string): string => {
  const localPart = email.split('@')[0];
  // Capitalize first letter and replace dots/underscores with spaces
  return localPart
    .replace(/[._]/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Welcome Banner Component
 * 
 * Renders a personalized welcome message with the user's name
 * and a notification toggle button.
 * 
 * @param props - Component properties
 * @returns JSX.Element - Rendered welcome banner
 * 
 * @example
 * ```tsx
 * <WelcomeBanner userName="John" userEmail="john@example.com" />
 * ```
 */
export const WelcomeBanner = ({ 
  userName, 
  userEmail = '' 
}: WelcomeBannerProps) => {
  const { toast } = useToast();
  const { 
    isSupported, 
    isEnabled, 
    isPending, 
    requestPermission, 
    showNotification 
  } = usePushNotifications();

  // Determine display name
  const displayName = userName || (userEmail ? getNameFromEmail(userEmail) : 'Gardener');
  const greeting = getTimeGreeting();

  /**
   * Handles notification permission request
   * Shows appropriate feedback based on result
   */
  const handleEnableNotifications = async (): Promise<void> => {
    const granted = await requestPermission();
    
    if (granted) {
      toast({
        title: 'Notifications enabled! 🔔',
        description: "You'll receive reminders for plant care activities.",
      });
      
      // Show a test notification
      showNotification({
        title: 'Garden Care',
        body: 'Notifications are now enabled! We\'ll remind you to care for your plants.',
      });
    } else {
      toast({
        title: 'Notifications blocked',
        description: 'You can enable them later in your browser settings.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20 p-4 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gradient-garden flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-display font-semibold text-foreground">
              {greeting}, {displayName}! 👋
            </h2>
            <p className="text-sm text-muted-foreground">
              Ready to care for your plants today?
            </p>
          </div>
        </div>

        {/* Notification Toggle */}
        {isSupported && (
          <Button
            variant={isEnabled ? 'outline' : 'garden'}
            size="sm"
            onClick={handleEnableNotifications}
            disabled={isPending || isEnabled}
            className="gap-2"
          >
            {isEnabled ? (
              <>
                <Bell className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Enabled</span>
              </>
            ) : (
              <>
                <BellOff className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Enable Alerts</span>
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
};

export default WelcomeBanner;
