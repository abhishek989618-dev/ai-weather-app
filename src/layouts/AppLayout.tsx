import { Outlet } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { Sidebar } from '../components/Sidebar'
import { Footer } from '../components/Footer'

export function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-[1600px] flex-col gap-6 px-4 py-4 md:px-6 xl:px-8">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <Sidebar />
          <main className="flex min-h-[calc(100vh-5rem)] flex-col gap-6">
            <Outlet />
          </main>
        </div>
      </div>
      <Footer />
    </div>
  )
}
