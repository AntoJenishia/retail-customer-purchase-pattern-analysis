import { Navigate, Route, Routes } from 'react-router-dom'
import { Sidebar } from './components/Layout/Sidebar'
import { TopBar } from './components/Layout/TopBar'
import { BasketPage } from './pages/BasketPage'
import { FrequencyPage } from './pages/FrequencyPage'
import { IngestionPage } from './pages/IngestionPage'
import { InsightsPage } from './pages/InsightsPage'
import { PatternsPage } from './pages/PatternsPage'

function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-shell">
        <TopBar />
        <main className="page-shell page-transition">
          <Routes>
            <Route path="/" element={<IngestionPage />} />
            <Route path="/frequency" element={<FrequencyPage />} />
            <Route path="/basket" element={<BasketPage />} />
            <Route path="/patterns" element={<PatternsPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
