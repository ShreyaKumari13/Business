import * as React from "react"
import { cn } from "@/lib/utils"

type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link' | 'gradient'
type ButtonSize = 'default' | 'sm' | 'lg' | 'xl' | 'icon'

const getButtonClasses = (variant: ButtonVariant, size: ButtonSize) => {
  const baseClasses = "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95"

  const variantClasses = {
    default: "bg-primary-600 text-white hover:bg-primary-700 shadow-soft hover:shadow-medium transition-all duration-200",
    destructive: "bg-error-600 text-white hover:bg-error-700 shadow-soft hover:shadow-medium transition-all duration-200",
    outline: "border border-neutral-300 bg-white hover:bg-neutral-50 hover:text-neutral-900 shadow-soft hover:shadow-medium dark:border-neutral-600 dark:bg-gray-800 dark:hover:bg-gray-700 dark:hover:text-white transition-all duration-200",
    secondary: "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 shadow-soft hover:shadow-medium dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700 transition-all duration-200",
    ghost: "hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-gray-800 dark:hover:text-gray-100 transition-all duration-200",
    link: "text-primary-600 underline-offset-4 hover:underline dark:text-primary-400 transition-all duration-200",
    gradient: "bg-gradient-primary text-white hover:shadow-colored shadow-soft transition-all duration-300",
  }

  const sizeClasses = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-lg px-8",
    xl: "h-12 rounded-lg px-10 text-base",
    icon: "h-10 w-10",
  }

  return `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', loading = false, children, disabled, ...props }, ref) => {
    return (
      <button
        className={cn(getButtonClasses(variant, size), className)}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading...
          </>
        ) : (
          children
        )}
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button }
