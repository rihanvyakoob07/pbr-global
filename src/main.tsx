import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { store } from './lib'
import Batches from './pages/Batches'
import Home from './pages/Home'
import Join from './pages/Join'
import NotFound from './pages/NotFound'
import Policy from './pages/Policy'
import TrackPage from './pages/TrackPage'
import Welcome from './pages/Welcome'
import './styles/base.css'
import './styles/home.css'
import './styles/pages.css'

const routes = (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="tracks/:id" element={<TrackPage />} />
      <Route path="batches" element={<Batches />} />
      <Route path="join/:productId?" element={<Join />} />
      <Route path="welcome" element={<Welcome />} />
      <Route path="policies/:slug" element={<Policy />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
)

// The single-file preview has no server behind it, so it keeps its route in memory.
const preview = import.meta.env.MODE === 'preview'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {preview ? <MemoryRouter initialEntries={[store.get<string>('path') || '/']}>{routes}</MemoryRouter> : <BrowserRouter>{routes}</BrowserRouter>}
  </StrictMode>,
)
