import { useState, useRef, useEffect, type ReactNode } from 'react'
import { cn } from './lib/utils'

interface Tab {
  id: string
  label: string
  icon?: ReactNode
  count?: number
}

interface TabsProps {
  tabs: Tab[]
  activeTab: string
  onChange: (id: string) => void
  className?: string
  /** Visual style variant */
  variant?: 'underline' | 'pills'
}

export function Tabs({ tabs, activeTab, onChange, className, variant = 'underline' }: TabsProps) {
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({})
  const tabsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (variant !== 'underline' || !tabsRef.current) return
    const activeEl = tabsRef.current.querySelector<HTMLButtonElement>(`[data-tab-id="${activeTab}"]`)
    if (activeEl) {
      setIndicatorStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
      })
    }
  }, [activeTab, variant])

  if (variant === 'pills') {
    return (
      <div className={cn('flex gap-1 rounded-xl bg-zinc-100 p-1 dark:bg-ink-900', className)} role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200',
              activeTab === tab.id
                ? 'bg-white text-zinc-900 shadow-sm dark:bg-ink-800 dark:text-zinc-100'
                : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200',
            )}
          >
            {tab.icon}
            {tab.label}
            {tab.count != null && (
              <span className={cn(
                'rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none',
                activeTab === tab.id
                  ? 'bg-brand/10 text-brand'
                  : 'bg-zinc-200 text-zinc-500 dark:bg-ink-700 dark:text-zinc-400',
              )}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className={cn('relative', className)}>
      <div ref={tabsRef} className="flex gap-1 border-b border-zinc-200 dark:border-ink-800" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            data-tab-id={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-colors duration-200 border-b-2 -mb-px',
              activeTab === tab.id
                ? 'border-brand text-brand dark:text-brand-secondary dark:border-brand-secondary'
                : 'border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200',
            )}
          >
            {tab.icon}
            {tab.label}
            {tab.count != null && (
              <span className={cn(
                'rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none',
                activeTab === tab.id
                  ? 'bg-brand/10 text-brand'
                  : 'bg-zinc-100 text-zinc-500 dark:bg-ink-800 dark:text-zinc-400',
              )}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>
      {/* Animated underline indicator */}
      <div
        className="absolute bottom-0 h-0.5 bg-brand dark:bg-brand-secondary transition-all duration-300 ease-out"
        style={indicatorStyle}
      />
    </div>
  )
}
