import { cn } from '@/lib/utils'

const sizes = {
  sm: 'size-4 border-2',
  md: 'size-8 border-[3px]',
  lg: 'size-12 border-4',
}

type SpinnerProps = React.ComponentProps<'span'> & {
  size?: keyof typeof sizes
  label?: string
}

/** Ring spinner in the theme's primary color. Slows down (doesn't stop) under reduced motion, so it still reads as "busy". */
function Spinner({ size = 'sm', label = 'Loading', className, ...props }: SpinnerProps) {
  return (
    <span role="status" aria-live="polite" className={cn('inline-flex', className)} {...props}>
      <span
        aria-hidden="true"
        className={cn(
          'inline-block animate-spin rounded-full border-primary/20 border-t-primary motion-reduce:[animation-duration:2s]',
          sizes[size],
        )}
      />
      <span className="sr-only">{label}</span>
    </span>
  )
}

export { Spinner }
