import { Spinner } from '@/components/ui/spinner'

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <Spinner size="lg" />
      <span aria-hidden="true" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Loading</span>
    </div>
  )
}
