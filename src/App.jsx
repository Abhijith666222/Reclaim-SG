import { Routes, Route } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import LandingPage from './pages/LandingPage'
import EventDetailPage from './pages/EventDetailPage'
import ImpactDashboardPage from './pages/ImpactDashboardPage'
import ReportsListPage from './pages/ReportsListPage'
import ReportDetailPage from './pages/ReportDetailPage'
import ResourcesPage from './pages/ResourcesPage'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="events" element={<LandingPage eventsOnly />} />
        <Route path="impact" element={<ImpactDashboardPage />} />
        <Route path="reports" element={<ReportsListPage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="event/:id" element={<EventDetailPage />} />
      </Route>
      <Route path="reports/:eventId" element={<ReportDetailPage />} />
    </Routes>
  )
}

export default App
