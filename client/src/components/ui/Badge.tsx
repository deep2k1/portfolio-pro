import { cn } from '../../lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'purple' | 'green' | 'gray'
  className?: string
}

const variants = {
  purple: 'text-accent-purple bg-accent-purple/10 border-accent-purple/25',
  green: 'text-accent-green bg-accent-green/10 border-accent-green/20',
  gray: 'text-gray-400 bg-white/5 border-white/10',
}

export default function Badge({ children, variant = 'gray', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'px-3 py-1 text-xs border rounded-full font-normal',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
