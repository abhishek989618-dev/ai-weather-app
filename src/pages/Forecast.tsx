export function Forecast() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">Forecast</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">Hourly and 7-day outlooks.</h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
        Get precise hourly changes, extended forecasts, and chart-based weather trends.
      </p>
    </div>
  )
}
