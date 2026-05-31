import { forwardRef } from 'react'
import { Loader2 } from 'lucide-react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
}

const base =
  'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-colors ' +
  'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ' +
  'disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary/90',
  secondary: 'bg-secondary text-on-secondary hover:bg-secondary/90',
  outline: 'border border-outline text-on-surface bg-transparent hover:bg-surface-container',
  ghost: 'text-on-surface-variant bg-transparent hover:bg-surface-container hover:text-on-surface',
  danger: 'bg-error text-on-error hover:opacity-90 focus:ring-error',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-base min-w-[44px]',
  lg: 'h-12 px-6 text-lg',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, leadingIcon, trailingIcon, className, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled ?? loading}
        className={`${base} ${variants[variant]} ${sizes[size]} ${className ?? ''}`}
        {...props}
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : leadingIcon}
        {children}
        {!loading && trailingIcon}
      </button>
    )
  },
)

Button.displayName = 'Button'
