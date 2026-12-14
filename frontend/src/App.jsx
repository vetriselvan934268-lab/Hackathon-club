import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { Toaster } from 'react-hot-toast';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TeamMembers from './pages/TeamMembers';
import Projects from './pages/Projects';
import Events from './pages/Events';
import Announcements from './pages/Announcements';
import EmailCenter from './pages/EmailCenter';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

// Admin
import AdminDashboard from './admin/AdminDashboard';
import ManageMembers from './admin/ManageMembers';
import AddMember from './admin/AddMember';
import ManageProjects from './admin/ManageProjects';
import ManageEvents from './admin/ManageEvents';
import ManagePosts from './admin/ManagePosts';
import ManageEmails from './admin/ManageEmails';
import ManageRequests from './admin/ManageRequests';
import AdminSettings from './admin/AdminSettings';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Toaster position="top-right" />
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <div className="app-container">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/events" element={<Events />} />
              <Route path="/announcements" element={<Announcements />} />

              {/* Protected Routes (Member + Owner) */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/team-members"
                element={
                  <ProtectedRoute>
                    <TeamMembers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/projects"
                element={
                  <ProtectedRoute>
                    <Projects />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/events"
                element={
                  <ProtectedRoute>
                    <Events />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/announcements"
                element={
                  <ProtectedRoute>
                    <Announcements />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/email-center"
                element={
                  <ProtectedRoute>
                    <EmailCenter />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/notifications"
                element={
                  <ProtectedRoute>
                    <Notifications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                }
              />

              {/* Admin Only Routes (Owner) */}
              <Route
                path="/admin/*"
                element={
                  <ProtectedRoute requireOwner>
                    <AdminRoutes />
                  </ProtectedRoute>
                }
              />

              {/* Redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </BrowserRouter>
      </NotificationProvider>
    </AuthProvider>
  );
}

function AdminRoutes() {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content-wrapper">
          <Routes>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/members" element={<ManageMembers />} />
            <Route path="/admin/members/add" element={<AddMember />} />
            <Route path="/admin/projects" element={<ManageProjects />} />
            <Route path="/admin/events" element={<ManageEvents />} />
            <Route path="/admin/posts" element={<ManagePosts />} />
            <Route path="/admin/emails" element={<ManageEmails />} />
            <Route path="/admin/requests" element={<ManageRequests />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default App;