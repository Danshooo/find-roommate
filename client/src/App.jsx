import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ProfileSetup from './pages/ProfileSetup.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Matching from './pages/Matching.jsx';
import RoommateDetail from './pages/RoommateDetail.jsx';
import Apartments from './pages/Apartments.jsx';
import ApartmentAnalyzer from './pages/ApartmentAnalyzer.jsx';
import MapPage from './pages/MapPage.jsx';
import AIAssistant from './pages/AIAssistant.jsx';
import MatchChat from './pages/MatchChat.jsx';
import MyProfile from './pages/MyProfile.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile-setup" element={<ProfileSetup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/matching" element={<Matching />} />
          <Route path="/roommates/:id" element={<RoommateDetail />} />
          <Route path="/apartments" element={<Apartments />} />
          <Route path="/apartments/analyze" element={<ApartmentAnalyzer />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/ai" element={<AIAssistant />} />
          <Route path="/assistant" element={<Navigate to="/ai" />} />
          <Route path="/chat/:id" element={<MatchChat />} />
          <Route path="/profile" element={<MyProfile />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
