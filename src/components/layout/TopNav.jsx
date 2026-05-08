import { motion } from 'framer-motion'
import { Compass, Search, UserCircle2 } from 'lucide-react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { navItems } from '../../data/siteContent'

export function TopNav({ tone = 'light' }) {
  const location = useLocation()
  const navigate = useNavigate()
  const panelClass = tone === 'dark' ? 'museum-panel-dark text-gallery-white' : 'museum-panel text-gallery-ink'
  const logoColor = tone === 'dark' ? 'text-gallery-white' : 'text-gallery-ink'
  const iconColor = tone === 'dark' ? 'text-white/70 hover:text-white' : 'text-gallery-muted hover:text-gallery-ink'

  function handleSearchClick() {
    if (location.pathname === '/archive') {
      window.dispatchEvent(new CustomEvent('timeless-gallery:focus-search'))
      return
    }

    navigate('/archive?focus=search')
  }

  return (
    <motion.header
      className="fixed inset-x-0 top-4 z-40"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`museum-shell flex items-center justify-between gap-4 rounded-[1rem] px-5 py-4 md:px-8 ${panelClass}`}>
        <NavLink className={`font-display text-3xl leading-none md:text-[3.1rem] ${logoColor}`} to="/">
          The Timeless Gallery
        </NavLink>

        <nav className="hidden items-center gap-5 md:flex lg:gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                `border-b pb-1 text-[0.62rem] font-semibold uppercase tracking-[0.26em] transition ${
                  isActive
                    ? 'border-gallery-gold text-gallery-gold'
                    : tone === 'dark'
                      ? 'border-transparent text-white/65 hover:text-white'
                      : 'border-transparent text-gallery-muted hover:text-gallery-ink'
                }`
              }
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            aria-label="Search the archive"
            className={`rounded-full p-2 transition ${iconColor}`}
            onClick={handleSearchClick}
            type="button"
          >
            <Search className="h-4 w-4" />
          </button>
          <button className={`hidden rounded-full p-2 transition ${iconColor} md:inline-flex`} type="button" aria-label="Curatorial ambient mode">
            <Compass className="h-4 w-4" />
          </button>
          <button className={`rounded-full p-2 transition ${iconColor}`} type="button" aria-label="Visitor profile">
            <UserCircle2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.header>
  )
}
