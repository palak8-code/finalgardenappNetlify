/**
 * Auth Page Component
 * 
 * Main authentication page providing multiple sign-in options:
 * - Google OAuth (recommended for ease of use)
 * - Email/Password (traditional authentication)
 * 
 * Handles both login and signup flows with automatic redirection
 * for authenticated users.
 * 
 * @module pages/Auth
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { 
  GoogleSignInButton, 
  EmailPasswordForm, 
  AuthDivider 
} from '@/components/auth';

/**
 * Authentication Page Component
 * 
 * Renders the authentication interface with multiple sign-in options.
 * Automatically redirects authenticated users to the home page.
 * 
 * @returns JSX.Element - Rendered authentication page
 * 
 * @example
 * ```tsx
 * // In router configuration
 * <Route path="/auth" element={<Auth />} />
 * ```
 */
const Auth = () => {
  const navigate = useNavigate();
  const { user, isLoading: authLoading } = useAuth();
  
  // Toggle between login and signup modes
  const [isLogin, setIsLogin] = useState(true);

  /**
   * Effect: Redirect authenticated users
   * 
   * Navigates to home page when user is authenticated.
   * Prevents authenticated users from accessing auth page.
   */
  useEffect(() => {
    if (user) {
      navigate('/home');
    }
  }, [user, navigate]);

  /**
   * Toggles between login and signup modes
   * 
   * @returns void
   */
  const toggleAuthMode = (): void => {
    setIsLogin((prev) => !prev);
  };

  // Loading state while checking authentication
  if (authLoading) {
    return <AuthLoadingState />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Brand Header */}
        <AuthHeader isLogin={isLogin} />

        {/* Authentication Card */}
        <div className="bg-card rounded-2xl border border-border shadow-soft p-6 space-y-6">
          {/* Google OAuth Button (Primary Option) */}
          <GoogleSignInButton />

          {/* Visual Separator */}
          <AuthDivider text="or continue with email" />

          {/* Email/Password Form */}
          <EmailPasswordForm isLogin={isLogin} />

          {/* Mode Toggle Link */}
          <div className="text-center space-y-2">
            <button
              type="button"
              onClick={toggleAuthMode}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {isLogin 
                ? "Don't have an account? Sign up" 
                : 'Already have an account? Sign in'}
            </button>
            <div>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-sm text-garden-leaf hover:text-garden-stem transition-colors font-medium"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Auth Header Component
 * 
 * Displays the brand logo and contextual heading.
 * 
 * @param props - Component properties
 * @param props.isLogin - Whether in login mode
 * @returns JSX.Element - Rendered header
 */
const AuthHeader = ({ isLogin }: { isLogin: boolean }) => (
  <div className="flex flex-col items-center gap-4">
    {/* Logo */}
    <div className="w-16 h-16 rounded-2xl gradient-garden flex items-center justify-center shadow-lifted">
      <Leaf className="h-8 w-8 text-primary-foreground" aria-hidden="true" />
    </div>
    
    {/* Brand Name & Tagline */}
    <div className="text-center">
      <h1 className="text-3xl font-display font-bold text-foreground">
        Garden Care
      </h1>
      <p className="text-muted-foreground mt-1">
        {isLogin 
          ? 'Welcome back to your garden' 
          : 'Start your plant care journey'}
      </p>
    </div>
  </div>
);

/**
 * Auth Loading State Component
 * 
 * Displays a loading indicator while authentication state is being determined.
 * 
 * @returns JSX.Element - Rendered loading state
 */
const AuthLoadingState = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="animate-pulse flex flex-col items-center gap-4">
      <Leaf className="h-12 w-12 text-primary animate-sway" aria-hidden="true" />
      <p className="text-muted-foreground">Loading...</p>
    </div>
  </div>
);

export default Auth;
