import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import BookAppointment from './pages/BookAppointment';
import CheckAppointment from './pages/CheckAppointment';
import CancelAppointment from './pages/CancelAppointment';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import Clients from './pages/Clients';
import Services from './pages/Services';
import Settings from './pages/Settings';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<><Header /><main><Home /></main><Footer /></>} />
          <Route path="/book" element={<><Header /><main><BookAppointment /></main><Footer /></>} />
          <Route path="/check-appointment" element={<><Header /><main><CheckAppointment /></main><Footer /></>} />
          <Route path="/cancel-appointment" element={<><Header /><main><CancelAppointment /></main><Footer /></>} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="clients" element={<Clients />} />
            <Route path="services" element={<Services />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
