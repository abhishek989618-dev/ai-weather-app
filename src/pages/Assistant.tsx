export function Assistant() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">AI Assistant</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">Ask anything weather related.</h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
        Use natural language to ask about rain, travel safety, health advice, and the best time to go outdoors.
      </p>
    </div>
  )
}
