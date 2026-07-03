export function Settings() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">Settings</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">Customize your weather.</h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
        Switch themes, units, notifications, and location permissions for your personal forecast experience.
      </p>
    </div>
  )
}
