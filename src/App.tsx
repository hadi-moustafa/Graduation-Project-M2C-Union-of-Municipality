import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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
import NotificationCenter from './pages/notifications/NotificationCenter';
import EmergencyAlert from './pages/notifications/EmergencyAlert';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/municipalities" element={<MunicipalityList />} />
              <Route path="/municipalities/add" element={<MunicipalityAdd />} />
              <Route path="/municipalities/edit/:id" element={<MunicipalityEdit />} />
              <Route path="/municipalities/compare" element={<MunicipalityCompare />} />
              <Route path="/notifications/center" element={<NotificationCenter />} />
              <Route path="/notifications/emergency" element={<EmergencyAlert />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
