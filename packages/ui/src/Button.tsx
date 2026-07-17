import React from 'react'
import { cn } from './lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger' | 'success'
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Show a loading spinner and disable interaction */
  loading?: boolean
  /** Icon element rendered before children */
  icon?: React.ReactNode
  /** Icon element rendered after children */
  iconRight?: React.ReactNode
  /** Render as icon-only (square aspect) */
  iconOnly?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white border-transparent shadow-sm hover:bg-brand-hover active:scale-[0.97]',
  secondary:
    'bg-white text-zinc-700 border-zinc-200 shadow-xs hover:bg-zinc-50 hover:border-zinc-300 dark:bg-ink-900 dark:text-zinc-300 dark:border-ink-700 dark:hover:bg-ink-800',
  ghost:
    'bg-transparent text-zinc-600 border-transparent hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-ink-800 dark:hover:text-zinc-100',
  outline:
    'bg-transparent text-brand border-brand/30 hover:bg-brand/5 hover:border-brand/50 dark:text-brand-secondary dark:border-brand-secondary/30 dark:hover:bg-brand/10',
  danger:
    'bg-red-600 text-white border-transparent shadow-sm hover:bg-red-700 active:scale-[0.97]',
  success:
    'bg-emerald-600 text-white border-transparent shadow-sm hover:bg-emerald-700 active:scale-[0.97]',
}

const sizeStyles: Record<ButtonSize, string> = {
  xs: 'text-xs px-2.5 py-1.5 gap-1.5 rounded-md',
  sm: 'text-sm px-3 py-1.5 gap-1.5 rounded-lg',
  md: 'text-sm px-4 py-2 gap-2 rounded-lg',
  lg: 'text-base px-5 py-2.5 gap-2 rounded-xl',
}

const iconOnlySizes: Record<ButtonSize, string> = {
  xs: 'p-1.5 rounded-md',
  sm: 'p-2 rounded-lg',
  md: 'p-2.5 rounded-lg',
  lg: 'p-3 rounded-xl',
}

function Spinner({ className }: { className?: string }) {
  return (
    <svg
      className={cn('animate-spin', className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  iconOnly = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-150 cursor-pointer border',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
        variantStyles[variant],
        iconOnly ? iconOnlySizes[size] : sizeStyles[size],
        className,
      )}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <Spinner className={size === 'xs' || size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      {!iconOnly && children}
      {iconRight && !loading && <span className="shrink-0">{iconRight}</span>}
    </button>
  )
}