import { useEffect, useEffectEvent } from 'react'
import { Footer } from './Footer'
import { TopNav } from './TopNav'

function AmbientCursorGlow({ tone }) {
  const updateCursor = useEffectEvent((event) => {
    document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`)
    document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`)
  })

  useEffect(() => {
    window.addEventListener('pointermove', updateCursor)
    return () => window.removeEventListener('pointermove', updateCursor)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] transition duration-700"
      style={{
        background:
          tone === 'dark'
            ? 'radial-gradient(520px circle at var(--cursor-x) var(--cursor-y), rgba(212, 178, 106, 0.08), transparent 70%)'
            : 'radial-gradient(420px circle at var(--cursor-x) var(--cursor-y), rgba(196, 159, 80, 0.08), transparent 72%)',
      }}
    />
  )
}

export function SiteChrome({ children, tone = 'light' }) {
  useEffect(() => {
    document.body.dataset.tone = tone
    return () => {
      document.body.dataset.tone = 'light'
    }
  }, [tone])

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AmbientCursorGlow tone={tone} />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.45),transparent_38%)]" />
      <TopNav tone={tone} />
      <main className="relative z-10 pt-24 md:pt-28">{children}</main>
      <Footer tone={tone} />
    </div>
  )
}
