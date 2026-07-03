import { Link, NavLink } from 'react-router-dom'
import { routes } from '../constants/routes'
import { Moon, SunMedium, Thermometer, Wind, MapPin, Sparkles } from 'lucide-react'
import { ThemeSwitcher } from './ThemeSwitcher'

const navItems = [
  { label: 'Home', path: routes.home },
  { label: 'Search', path: routes.search },
  { label: 'Assistant', path: routes.assistant },
  { label: 'Map', path: routes.map },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to={routes.home} className="flex items-center gap-3 text-white">
          <div className="grid h-12 w-12 place-items-center rounded-3xl bg-cyan-500/15 text-cyan-300 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-300/10">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/80">SkyMind AI</p>
            <p className="text-sm font-semibold text-white">Weather Forecast Assistant</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-3xl border border-white/10 bg-white/5 px-3 py-2 text-slate-300 sm:flex">
            <SunMedium className="h-4 w-4" />
            <span className="text-sm">28°C</span>
          </div>
          <div className="hidden items-center gap-2 rounded-3xl border border-white/10 bg-white/5 px-3 py-2 text-slate-300 sm:flex">
            <Wind className="h-4 w-4" />
            <span className="text-sm">12 km/h</span>
          </div>
          <div className="hidden items-center gap-2 rounded-3xl border border-white/10 bg-white/5 px-3 py-2 text-slate-300 sm:flex">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm">UV 7</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-white/20 hover:bg-white/10">
              <Thermometer className="h-5 w-5" />
            </button>
            <button className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-white/20 hover:bg-white/10">
              <Wind className="h-5 w-5" />
            </button>
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </header>
  )
}
