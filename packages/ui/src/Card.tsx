import React from 'react'
import { cn } from './lib/utils'

type CardVariant = 'default' | 'glass' | 'bordered' | 'elevated'

interface CardProps {
  children: React.ReactNode
  className?: string
  variant?: CardVariant
  /** Enable hover-lift animation */
  hoverable?: boolean
  /** Click handler — adds cursor-pointer and focus styles */
  onClick?: () => void
}

const variantStyles: Record<CardVariant, string> = {
  default: 'bg-white border border-zinc-100 shadow-xs dark:bg-ink-900 dark:border-ink-800',
  glass: 'glass-card',
  bordered: 'bg-white border border-zinc-200 dark:bg-ink-900 dark:border-ink-700',
  elevated: 'bg-white shadow-md dark:bg-ink-900',
}

export default function Card({
  children,
  className,
  variant = 'default',
  hoverable = false,
  onClick,
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl overflow-hidden',
        variantStyles[variant],
        hoverable && 'hover-lift cursor-pointer',
        onClick && 'cursor-pointer focus-visible:ring-2 focus-visible:ring-brand/40',
        className,
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick() } } : undefined}
    >
      {children}
    </div>
  )
}

/* ── Composition sub-components ─────────────────────────────────────────── */

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('px-5 pt-5 pb-0', className)}>
      {children}
    </div>
  )
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('px-5 py-4', className)}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('px-5 pb-5 pt-0 border-t border-zinc-50 dark:border-ink-800', className)}>
      {children}
    </div>
  )
}