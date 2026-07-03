import { AnimatePresence, motion } from 'framer-motion'
import { CloudSnow, Droplet, Sparkles, Sunrise, Sunset, Wind } from 'lucide-react'

export function Home() {
  return (
    <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.24),transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),transparent_24%)]" />
      <div className="relative z-10 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="space-y-6"
        >
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">Good afternoon, Alex</p>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">SkyMind AI Weather Hub</h1>
            <p className="max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
              AI-powered weather insights with live forecasts, radar maps, and personalized advice for every plan.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Humidity', value: '68%', icon: Droplet },
              { label: 'Wind', value: '12 km/h', icon: Wind },
              { label: 'UV Index', value: '7', icon: Sparkles },
              { label: 'Sunrise', value: '06:12', icon: Sunrise },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/10 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-500/10 text-cyan-200">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">{item.label}</p>
                    <p className="text-lg font-semibold text-white">{item.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: 'easeOut', delay: 0.12 }}
          className="rounded-[32px] border border-white/10 bg-slate-950/85 p-6 shadow-2xl shadow-black/30"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">Current</p>
              <h2 className="mt-3 text-6xl font-semibold text-white">28°C</h2>
              <p className="text-sm text-slate-400">Mostly cloudy · San Francisco, CA</p>
            </div>
            <div className="rounded-3xl bg-white/5 p-5 text-slate-100 shadow-inner shadow-white/5">
              <CloudSnow className="h-14 w-14 text-cyan-300" />
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { label: 'Feels like', value: '30°C' },
              { label: 'Pressure', value: '1018 hPa' },
              { label: 'Visibility', value: '9 km' },
              { label: 'Moon phase', value: 'Waxing Gibbous' },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                <p className="font-medium text-slate-200">{item.label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-4">
            {[
              { label: 'Rain chance', value: '24%' },
              { label: 'Cloud cover', value: '56%' },
              { label: 'Air quality', value: 'Moderate' },
              { label: 'Sunset', value: '19:46' },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                <p className="text-slate-400">{item.label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.6 }}
          className="mt-10 rounded-[32px] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/20"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">AI insight</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Outfit advice for the day</h3>
            </div>
            <p className="rounded-3xl border border-cyan-500/15 bg-cyan-500/5 px-4 py-2 text-sm text-cyan-200">
              “Stay hydrated and use sunscreen after 1 PM.”
            </p>
          </div>
          <div className="mt-6 text-sm leading-7 text-slate-300">
            Expect temperatures to rise in the afternoon. Humidity stays moderate, so light layers and a small umbrella are advised if you step outside.
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
