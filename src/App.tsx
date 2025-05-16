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
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AvailableServices from './pages/services/AvailableServices';
import Feedback from './pages/services/Feedback';
import ActiveProjects from './pages/projects/ActiveProjects';
import ProjectStatistics from './pages/projects/ProjectStatistics';
import GenerateReport from './pages/reports/GenerateReport';
import ReportList from './pages/reports/ReportList';
import ViewReports from './pages/reports/ViewReports';
import ContactList from './pages/contacts/ContactList';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import IssueDocument from './pages/documents/IssueDocument';
import VerifyDocument from './pages/documents/VerifyDocument';
import RenewDocument from './pages/documents/RenewDocument';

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
                <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                <Route path="/municipalities" element={<ProtectedRoute><MunicipalityList /></ProtectedRoute>} />
                <Route path="/municipalities/add" element={<ProtectedRoute><MunicipalityAdd /></ProtectedRoute>} />
                <Route path="/municipalities/edit/:id" element={<ProtectedRoute><MunicipalityEdit /></ProtectedRoute>} />
                <Route path="/municipalities/compare" element={<ProtectedRoute><MunicipalityCompare /></ProtectedRoute>} />
                <Route path="/municipalities/resources" element={<ProtectedRoute><MunicipalityResources /></ProtectedRoute>} />
                <Route path="/notifications/center" element={<ProtectedRoute><NotificationCenter /></ProtectedRoute>} />
                <Route path="/notifications/emergency" element={<ProtectedRoute><EmergencyAlert /></ProtectedRoute>} />
                <Route path="/login" element={<ProtectedRoute><Login /></ProtectedRoute>} />
                <Route path="/register" element={<ProtectedRoute><Register /></ProtectedRoute>} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/services/available" element={<ProtectedRoute><AvailableServices /></ProtectedRoute>} />
                <Route path="/services/feedback" element={<ProtectedRoute><Feedback /></ProtectedRoute>} />
                <Route path="/projects/active" element={<ProtectedRoute><ActiveProjects /></ProtectedRoute>} />
                <Route path="/projects/statistics" element={<ProtectedRoute><ProjectStatistics /></ProtectedRoute>} />
                <Route path="/reports/generate" element={<ProtectedRoute><GenerateReport /></ProtectedRoute>} />
                <Route path="/reports" element={<ProtectedRoute><ReportList /></ProtectedRoute>} />
                <Route path="/reports/view" element={<ProtectedRoute><ViewReports /></ProtectedRoute>} />
                <Route path="/contacts" element={<ProtectedRoute><ContactList /></ProtectedRoute>} />
                <Route path="/documents/issue" element={<ProtectedRoute><IssueDocument /></ProtectedRoute>} />
                <Route path="/documents/verify" element={<ProtectedRoute><VerifyDocument /></ProtectedRoute>} />
                <Route path="/documents/renew" element={<ProtectedRoute><RenewDocument /></ProtectedRoute>} />
                <Route path="*" element={<Navigate to="/" replace />} />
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
