import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { JobProvider } from './context/JobContext';
import { ToastProvider } from './context/ToastContext';

import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';

import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import SeekerDashboard from './pages/SeekerDashboard';
import EmployerDashboard from './pages/EmployerDashboard';
import PostJob from './pages/PostJob';
import Applications from './pages/Applications';

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <JobProvider>
            <ToastProvider>
              <div className="d-flex flex-column min-vh-100">
                <Navbar />
                <main className="flex-grow-1">
                  <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/jobs" element={<Jobs />} />
                    <Route path="/jobs/:id" element={<JobDetails />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Protected Routes - Any authenticated user */}
                    <Route
                      path="/profile"
                      element={
                        <ProtectedRoute>
                          <Profile />
                        </ProtectedRoute>
                      }
                    />

                    {/* Protected Routes - Job Seeker only */}
                    <Route
                      path="/dashboard/seeker"
                      element={
                        <ProtectedRoute allowedRoles={['seeker']}>
                          <SeekerDashboard />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/applications"
                      element={
                        <ProtectedRoute allowedRoles={['seeker']}>
                          <Applications />
                        </ProtectedRoute>
                      }
                    />

                    {/* Protected Routes - Employer only */}
                    <Route
                      path="/dashboard/employer"
                      element={
                        <ProtectedRoute allowedRoles={['employer']}>
                          <EmployerDashboard />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/post-job"
                      element={
                        <ProtectedRoute allowedRoles={['employer']}>
                          <PostJob />
                        </ProtectedRoute>
                      }
                    />
                  </Routes>
                </main>
                <Footer />
              </div>
            </ToastProvider>
          </JobProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
