/**
 * AuthDivider Component
 * 
 * A visual separator used between different authentication methods.
 * Displays a horizontal line with centered text (typically "or").
 * 
 * @module components/auth/AuthDivider
 */

interface AuthDividerProps {
  /** Text to display in the center of the divider */
  text?: string;
}

/**
 * Authentication Divider Component
 * 
 * Renders a horizontal divider with centered text, commonly used
 * to separate OAuth buttons from email/password forms.
 * 
 * @param props - Component properties
 * @returns JSX.Element - Rendered divider component
 * 
 * @example
 * ```tsx
 * <AuthDivider text="or continue with email" />
 * ```
 */
export const AuthDivider = ({ text = 'or' }: AuthDividerProps) => {
  return (
    <div className="relative my-6" role="separator" aria-orientation="horizontal">
      {/* Left line */}
      <div className="absolute inset-0 flex items-center">
        <span className="w-full border-t border-border" />
      </div>
      
      {/* Center text */}
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-card px-2 text-muted-foreground">
          {text}
        </span>
      </div>
    </div>
  );
};

export default AuthDivider;
