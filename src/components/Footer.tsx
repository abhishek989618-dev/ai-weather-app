export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90 py-5 text-sm text-slate-400">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>SkyMind AI © {new Date().getFullYear()}</p>
        <p className="text-slate-500">Built for premium weather experiences.</p>
      </div>
    </footer>
  )
}
