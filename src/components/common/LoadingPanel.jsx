export function LoadingPanel({ tone = 'light', lines = 3 }) {
  const panelClass = tone === 'dark' ? 'bg-white/[0.04]' : 'bg-white/65'
  const shimmerClass = tone === 'dark' ? 'bg-white/8' : 'bg-gallery-ink/5'

  return (
    <div className={`rounded-[1.5rem] ${panelClass} p-8 shadow-[0_18px_50px_rgba(25,20,14,0.08)]`}>
      <div className="space-y-4">
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={`h-4 animate-pulse rounded-full ${shimmerClass}`}
            style={{ width: `${100 - index * 14}%` }}
          />
        ))}
      </div>
    </div>
  )
}
