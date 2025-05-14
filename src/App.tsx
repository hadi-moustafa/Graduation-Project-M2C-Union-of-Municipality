import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './theme';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import MunicipalityList from './pages/municipalities/MunicipalityList';
import MunicipalityAdd from './pages/municipalities/MunicipalityAdd';
import MunicipalityEdit from './pages/municipalities/MunicipalityEdit';
import MunicipalityCompare from './pages/municipalities/MunicipalityCompare';
import MunicipalityResources from './pages/municipalities/MunicipalityResources';
import NotificationCenter from './pages/notifications/NotificationCenter';
import EmergencyAlert from './pages/notifications/EmergencyAlert';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Header />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/signin" element={<SignIn />} />
                <Route path="/" element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                } />
                <Route path="/municipalities" element={
                  <ProtectedRoute>
                    <MunicipalityList />
                  </ProtectedRoute>
                } />
                <Route path="/municipalities/add" element={
                  <ProtectedRoute>
                    <MunicipalityAdd />
                  </ProtectedRoute>
                } />
                <Route path="/municipalities/edit/:id" element={
                  <ProtectedRoute>
                    <MunicipalityEdit />
                  </ProtectedRoute>
                } />
                <Route path="/municipalities/compare" element={
                  <ProtectedRoute>
                    <MunicipalityCompare />
                  </ProtectedRoute>
                } />
                <Route path="/municipalities/resources" element={
                  <ProtectedRoute>
                    <MunicipalityResources />
                  </ProtectedRoute>
                } />
                <Route path="/notifications/center" element={
                  <ProtectedRoute>
                    <NotificationCenter />
                  </ProtectedRoute>
                } />
                <Route path="/notifications/emergency" element={
                  <ProtectedRoute>
                    <EmergencyAlert />
                  </ProtectedRoute>
                } />
                <Route path="*" element={<Navigate to="/signin" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
