import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { AuthProvider } from './context/AuthContext'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { HomePage } from './pages/HomePage'
import { PlaceholderAuthPage } from './pages/PlaceholderAuthPage'
import { FeaturePlaceholderPage } from './pages/FeaturePlaceholderPage'
import { DashboardPage } from './pages/DashboardPage'
import { CropDoctorPage } from './pages/CropDoctorPage'
import { CropPlannerPage } from './pages/CropPlannerPage'
import { FarmerAssistantPage } from './pages/FarmerAssistantPage'
import { MarketIntelligencePage } from './pages/MarketIntelligencePage'
import { StudentHubPage } from './pages/StudentHubPage'
import { CompanyIntelligencePage } from './pages/CompanyIntelligencePage'

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTopOnRoute />
          <div className="flex min-h-screen flex-col bg-white text-slate-900">
            <Navbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<PlaceholderAuthPage mode="login" />} />
                <Route path="/register" element={<PlaceholderAuthPage mode="register" />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/crop-doctor" element={<CropDoctorPage />} />
                <Route path="/crop-planner" element={<CropPlannerPage />} />
                <Route path="/market-intelligence" element={<MarketIntelligencePage />} />
                <Route path="/student-hub" element={<StudentHubPage />} />
                <Route path="/company-intelligence" element={<CompanyIntelligencePage />} />
                <Route path="/farmer-assistant" element={<FarmerAssistantPage />} />
                <Route path="/features/:slug" element={<FeaturePlaceholderPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </div>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  )
}
