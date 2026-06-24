import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ProtectedRoute, AdminRoute, GuestRoute } from './components/ProtectedRoute'
import DashboardLayout from './components/DashboardLayout'

// Pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import PublicPortfolio from './pages/PublicPortfolio'
import AdminDashboard from './pages/AdminDashboard'

// Dashboard pages
import DashboardHome from './pages/dashboard/DashboardHome'
import ProfilePage from './pages/dashboard/ProfilePage'
import EducationPage from './pages/dashboard/EducationPage'
import SkillsPage from './pages/dashboard/SkillsPage'
import ExperiencePage from './pages/dashboard/ExperiencePage'
import ProjectsPage from './pages/dashboard/ProjectsPage'
import CertificationsPage from './pages/dashboard/CertificationsPage'
import TemplatesPage from './pages/dashboard/TemplatesPage'
import PreviewPage from './pages/dashboard/PreviewPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
          <Route path="/p/:slug" element={<PublicPortfolio />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout><DashboardHome /></DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/profile" element={
            <ProtectedRoute>
              <DashboardLayout><ProfilePage /></DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/education" element={
            <ProtectedRoute>
              <DashboardLayout><EducationPage /></DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/skills" element={
            <ProtectedRoute>
              <DashboardLayout><SkillsPage /></DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/experience" element={
            <ProtectedRoute>
              <DashboardLayout><ExperiencePage /></DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/projects" element={
            <ProtectedRoute>
              <DashboardLayout><ProjectsPage /></DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/certifications" element={
            <ProtectedRoute>
              <DashboardLayout><CertificationsPage /></DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/templates" element={
            <ProtectedRoute>
              <DashboardLayout><TemplatesPage /></DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/preview" element={
            <ProtectedRoute>
              <DashboardLayout><PreviewPage /></DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Admin */}
          <Route path="/admin" element={
            <AdminRoute>
              <DashboardLayout><AdminDashboard /></DashboardLayout>
            </AdminRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
