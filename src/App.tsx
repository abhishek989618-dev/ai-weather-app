import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AppLayout } from './layouts/AppLayout'
import { Home } from './pages/Home'
import { Search } from './pages/Search'
import { Assistant } from './pages/Assistant'
import { MapView } from './pages/MapView'
import { Forecast } from './pages/Forecast'
import { Saved } from './pages/Saved'
import { Settings } from './pages/Settings'
import { About } from './pages/About'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2,
      cacheTime: 1000 * 60 * 10,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="search" element={<Search />} />
            <Route path="assistant" element={<Assistant />} />
            <Route path="map" element={<MapView />} />
            <Route path="forecast" element={<Forecast />} />
            <Route path="saved" element={<Saved />} />
            <Route path="settings" element={<Settings />} />
            <Route path="about" element={<About />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
