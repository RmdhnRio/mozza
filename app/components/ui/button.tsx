import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'ghost'
    | 'link'
    | 'brand-pink'
    | 'brand-purple'
    | 'brand-green'
    | 'brand-peach'
    | 'brand-turquoise'
  size?: 'sm' | 'md' | 'lg' | 'icon'
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = '',
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      children,
      disabled,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center rounded-full font-switzer font-medium whitespace-nowrap shrink-0 transition-[transform,background-color,color,box-shadow,filter,border-color] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple disabled:opacity-50 disabled:cursor-not-allowed enabled:active:scale-[0.96]'

    const variants = {
      primary: 'bg-brand-pink text-white hover:bg-brand-pink/90 shadow-lg shadow-brand-pink/30',
      secondary: 'bg-brand-purple text-white hover:bg-brand-purple/90 shadow-lg shadow-brand-purple/30',
      outline: 'border-2 border-brand-pink text-brand-pink hover:bg-brand-pink/10',
      ghost: 'text-gray-700 hover:bg-purple-50 hover:text-brand-purple',
      link: 'text-brand-pink underline-offset-4 hover:underline p-0 h-auto',
      'brand-pink': 'bg-brand-pink text-white hover:brightness-105 shadow-lg shadow-brand-pink/30',
      'brand-purple': 'bg-brand-purple text-white hover:brightness-105 shadow-lg shadow-brand-purple/30',
      'brand-green': 'bg-brand-green text-gray-900 hover:brightness-105 shadow-lg shadow-brand-green/30',
      'brand-peach': 'bg-brand-peach text-gray-900 hover:brightness-105 shadow-lg shadow-brand-peach/30',
      'brand-turquoise': 'bg-brand-turquoise text-gray-900 hover:brightness-105 shadow-lg shadow-brand-turquoise/30',
    }

    const sizes = {
      sm: 'text-sm px-4 py-1.5 min-h-[36px]',
      md: 'text-base px-6 py-2.5 min-h-[44px]',
      lg: 'text-lg px-8 py-3.5 min-h-[52px]',
      icon: 'h-10 w-10 p-2',
    }

    const widthStyles = fullWidth ? 'w-full' : ''

    const combinedClassName = [
      baseStyles,
      variants[variant],
      sizes[size],
      widthStyles,
      className,
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <button
        ref={ref}
        type={type}
        className={combinedClassName}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg
            aria-hidden="true"
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
        {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
      </button>
    )
  }
)

Button.displayName = 'Button'
