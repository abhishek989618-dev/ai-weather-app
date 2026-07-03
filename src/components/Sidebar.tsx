import { NavLink } from 'react-router-dom'
import { routes } from '../constants/routes'
import { Compass, MessageCircle, Sparkles, Settings, Star, TrendingUp } from 'lucide-react'

const sidebarItems = [
  { label: 'Forecast', path: routes.forecast, icon: TrendingUp },
  { label: 'Saved', path: routes.saved, icon: Star },
  { label: 'Settings', path: routes.settings, icon: Settings },
  { label: 'About', path: routes.about, icon: Compass },
]

export function Sidebar() {
  return (
    <aside className="hidden min-h-[calc(100vh-5rem)] rounded-[32px] border border-white/10 bg-slate-950/70 p-5 shadow-2xl shadow-black/20 lg:block">
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">Dashboard</p>
          <h2 className="text-xl font-semibold text-white">Quick panels</h2>
        </div>
        <div className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                    isActive ? 'bg-cyan-500/10 text-cyan-200' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            )
          })}
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
          <p className="mb-2 font-semibold text-white">Weather pulse</p>
          <p className="leading-6 text-slate-400">Always stay ahead of storms, air alerts, and trending climate insights.</p>
        </div>
      </div>
    </aside>
  )
}
