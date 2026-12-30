export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-bold tracking-tight text-foreground ${className}`}>
      Nano<span className="text-brand-ink">Windows</span>Film
    </span>
  )
}
