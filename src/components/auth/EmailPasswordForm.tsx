/**
 * EmailPasswordForm Component
 * 
 * A form component for email/password authentication (sign in and sign up).
 * Includes validation, error handling, loading states, and name capture during signup.
 * 
 * @module components/auth/EmailPasswordForm
 */

import { useState } from 'react';
import { z } from 'zod';
import { Mail, Lock, Loader2, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

/**
 * Zod schema for login form validation
 * Validates email format and minimum password length
 */
const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

/**
 * Zod schema for signup form validation
 * Includes name field validation
 */
const signupSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().trim().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

/**
 * Form validation errors type
 */
type FormErrors = {
  name?: string;
  email?: string;
  password?: string;
};

/**
 * Props for EmailPasswordForm component
 */
interface EmailPasswordFormProps {
  /** Whether the form is in login mode (vs sign up) */
  isLogin: boolean;
  /** Whether external actions are in progress */
  disabled?: boolean;
}

/**
 * Email/Password Authentication Form Component
 * 
 * Renders a form with email and password inputs for user authentication.
 * Supports both sign in and sign up modes with appropriate validation.
 * During signup, captures user's name for personalized experience.
 * 
 * @param props - Component properties
 * @returns JSX.Element - Rendered form component
 * 
 * @example
 * ```tsx
 * <EmailPasswordForm isLogin={true} />
 * ```
 */
export const EmailPasswordForm = ({ 
  isLogin, 
  disabled = false 
}: EmailPasswordFormProps) => {
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  // Hooks
  const { signIn, signUp } = useAuth();
  const { toast } = useToast();

  /**
   * Validates form inputs against the appropriate Zod schema
   * Uses different schemas for login vs signup modes
   * 
   * @returns boolean - True if validation passes, false otherwise
   */
  const validateForm = (): boolean => {
    const schema = isLogin ? loginSchema : signupSchema;
    const data = isLogin ? { email, password } : { name, email, password };
    const result = schema.safeParse(data);
    
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      
      // Map Zod errors to form fields
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof FormErrors;
        fieldErrors[field] = err.message;
      });
      
      setErrors(fieldErrors);
      return false;
    }
    
    setErrors({});
    return true;
  };

  /**
   * Handles successful sign-in response
   * Displays success toast notification
   */
  const handleSignInSuccess = (): void => {
    toast({
      title: 'Welcome back!',
      description: 'You have successfully signed in.',
    });
  };

  /**
   * Handles sign-in error response
   * Displays appropriate error message based on error type
   * 
   * @param error - Error object from authentication attempt
   */
  const handleSignInError = (error: Error): void => {
    const message = error.message.includes('Invalid login credentials')
      ? 'Invalid email or password. Please try again.'
      : error.message;

    toast({
      title: 'Login failed',
      description: message,
      variant: 'destructive',
    });
  };

  /**
   * Handles successful sign-up response
   * Displays success toast notification with user's name
   * 
   * @param userName - Name of the newly registered user
   */
  const handleSignUpSuccess = (userName: string): void => {
    toast({
      title: `Welcome, ${userName}!`,
      description: 'Your account has been created successfully.',
    });
  };

  /**
   * Handles sign-up error response
   * Displays appropriate error message based on error type
   * 
   * @param error - Error object from authentication attempt
   */
  const handleSignUpError = (error: Error): void => {
    const message = error.message.includes('User already registered')
      ? 'This email is already registered. Please sign in instead.'
      : error.message;

    toast({
      title: 'Sign up failed',
      description: message,
      variant: 'destructive',
    });
  };

  /**
   * Handles form submission
   * Validates inputs and initiates authentication flow
   * Passes user name as metadata during signup
   * 
   * @param e - Form submission event
   */
  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    
    // Validate form before submission
    if (!validateForm()) return;
    
    setIsSubmitting(true);

    try {
      if (isLogin) {
        // Handle sign-in flow
        const { error } = await signIn(email, password);
        
        if (error) {
          handleSignInError(error);
        } else {
          handleSignInSuccess();
        }
      } else {
        // Handle sign-up flow with name metadata
        const { error } = await signUp(email, password, name.trim());
        
        if (error) {
          handleSignUpError(error);
        } else {
          handleSignUpSuccess(name.trim());
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDisabled = disabled || isSubmitting;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name Input - Only shown during signup */}
      {!isLogin && (
        <div className="space-y-2">
          <Label htmlFor="name">Your Name</Label>
          <div className="relative">
            <User 
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" 
              aria-hidden="true"
            />
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pl-10"
              disabled={isDisabled}
              autoComplete="name"
              aria-describedby={errors.name ? 'name-error' : undefined}
              aria-invalid={!!errors.name}
            />
          </div>
          {errors.name && (
            <p id="name-error" className="text-sm text-destructive" role="alert">
              {errors.name}
            </p>
          )}
        </div>
      )}

      {/* Email Input */}
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <div className="relative">
          <Mail 
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" 
            aria-hidden="true"
          />
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10"
            disabled={isDisabled}
            autoComplete="email"
            aria-describedby={errors.email ? 'email-error' : undefined}
            aria-invalid={!!errors.email}
          />
        </div>
        {errors.email && (
          <p id="email-error" className="text-sm text-destructive" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      {/* Password Input */}
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Lock 
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
            aria-hidden="true" 
          />
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10"
            disabled={isDisabled}
            autoComplete={isLogin ? 'current-password' : 'new-password'}
            aria-describedby={errors.password ? 'password-error' : undefined}
            aria-invalid={!!errors.password}
          />
        </div>
        {errors.password && (
          <p id="password-error" className="text-sm text-destructive" role="alert">
            {errors.password}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="garden"
        size="lg"
        className="w-full"
        disabled={isDisabled}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>{isLogin ? 'Signing in...' : 'Creating account...'}</span>
          </>
        ) : (
          <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
        )}
      </Button>
    </form>
  );
};

export default EmailPasswordForm;
