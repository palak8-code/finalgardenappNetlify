/**
 * Push Notifications Hook
 * 
 * Manages push notification permissions and displays.
 * Uses the Web Notifications API for browser-based notifications.
 * 
 * Features:
 * - Permission request handling
 * - Notification display with customization
 * - Permission state tracking
 * 
 * @module hooks/usePushNotifications
 */

import { useState, useEffect, useCallback } from 'react';

/**
 * Notification permission states
 */
type NotificationPermission = 'default' | 'granted' | 'denied';

/**
 * Options for displaying a notification
 */
interface NotificationOptions {
  /** Title of the notification */
  title: string;
  /** Body text of the notification */
  body: string;
  /** Icon URL for the notification */
  icon?: string;
  /** Tag for notification grouping */
  tag?: string;
  /** Whether to require interaction to dismiss */
  requireInteraction?: boolean;
}

/**
 * Return type for usePushNotifications hook
 */
interface UsePushNotificationsReturn {
  /** Current permission state */
  permission: NotificationPermission;
  /** Whether notifications are supported */
  isSupported: boolean;
  /** Whether permission is granted */
  isEnabled: boolean;
  /** Whether permission request is pending */
  isPending: boolean;
  /** Request notification permission from user */
  requestPermission: () => Promise<boolean>;
  /** Show a notification */
  showNotification: (options: NotificationOptions) => void;
}

/**
 * Push Notifications Hook
 * 
 * Provides functionality for requesting notification permissions
 * and displaying push notifications to users.
 * 
 * @returns Object containing notification state and methods
 * 
 * @example
 * ```tsx
 * const { isEnabled, requestPermission, showNotification } = usePushNotifications();
 * 
 * // Request permission
 * await requestPermission();
 * 
 * // Show notification
 * showNotification({
 *   title: 'Watering Reminder',
 *   body: 'Time to water your Monstera!'
 * });
 * ```
 */
export const usePushNotifications = (): UsePushNotificationsReturn => {
  // State for tracking permission
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [isPending, setIsPending] = useState(false);

  // Check if Notification API is supported
  const isSupported = typeof window !== 'undefined' && 'Notification' in window;
  const isEnabled = permission === 'granted';

  /**
   * Initialize permission state on mount
   */
  useEffect(() => {
    if (isSupported) {
      setPermission(Notification.permission as NotificationPermission);
    }
  }, [isSupported]);

  /**
   * Requests notification permission from the user
   * 
   * Opens the browser's permission prompt for notifications.
   * Returns true if permission is granted, false otherwise.
   * 
   * @returns Promise<boolean> - Whether permission was granted
   */
  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (!isSupported) {
      console.warn('Notifications are not supported in this browser');
      return false;
    }

    // Already granted
    if (Notification.permission === 'granted') {
      setPermission('granted');
      return true;
    }

    // Already denied - cannot request again
    if (Notification.permission === 'denied') {
      setPermission('denied');
      return false;
    }

    // Request permission
    setIsPending(true);
    
    try {
      const result = await Notification.requestPermission();
      setPermission(result as NotificationPermission);
      return result === 'granted';
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    } finally {
      setIsPending(false);
    }
  }, [isSupported]);

  /**
   * Displays a push notification
   * 
   * Shows a notification with the provided options.
   * Requires permission to be granted first.
   * 
   * @param options - Notification display options
   */
  const showNotification = useCallback((options: NotificationOptions): void => {
    if (!isSupported) {
      console.warn('Notifications are not supported');
      return;
    }

    if (permission !== 'granted') {
      console.warn('Notification permission not granted');
      return;
    }

    try {
      const notification = new Notification(options.title, {
        body: options.body,
        icon: options.icon || '/pwa-192x192.png',
        tag: options.tag,
        requireInteraction: options.requireInteraction,
      });

      // Auto-close after 5 seconds if not requiring interaction
      if (!options.requireInteraction) {
        setTimeout(() => notification.close(), 5000);
      }

      // Handle click - focus the window
      notification.onclick = () => {
        window.focus();
        notification.close();
      };
    } catch (error) {
      console.error('Error showing notification:', error);
    }
  }, [isSupported, permission]);

  return {
    permission,
    isSupported,
    isEnabled,
    isPending,
    requestPermission,
    showNotification,
  };
};

export default usePushNotifications;
