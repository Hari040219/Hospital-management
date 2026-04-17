import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Activity, Users, PlusCircle, LayoutDashboard, Calendar, Stethoscope, Pill, DollarSign, MessageSquareHeart } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import AddPatient from './pages/AddPatient';
import PatientDetails from './pages/PatientDetails';
import Appointments from './pages/Appointments';
import DoctorDashboard from './pages/DoctorDashboard';
import Prescriptions from './pages/Prescriptions';
import Billing from './pages/Billing';
import Chatbot from './pages/Chatbot';

function App() {
  const location = useLocation();

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar Navigation */}
      <aside className="glass" style={{ width: '280px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', borderRight: '1px solid var(--border-color)', position: 'fixed', height: '100vh' }}>
        <div className="flex items-center gap-2">
          <Activity color="var(--primary)" size={32} />
          <h1 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: '700' }}>NexCare</h1>
        </div>
        
        <nav className="flex flex-col gap-4 mt-8">
          <Link to="/" className={`flex items-center gap-4 ${location.pathname === '/' ? 'active-nav' : 'nav-link'}`} style={navStyle(location.pathname === '/')}>
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link to="/new" className={`flex items-center gap-4 ${location.pathname === '/new' ? 'active-nav' : 'nav-link'}`} style={navStyle(location.pathname === '/new')}>
            <PlusCircle size={20} /> Register Patient
          </Link>
          <Link to="/appointments" className={`flex items-center gap-4 ${location.pathname === '/appointments' ? 'active-nav' : 'nav-link'}`} style={navStyle(location.pathname === '/appointments')}>
            <Calendar size={20} /> Appointments
          </Link>
          <Link to="/doctor" className={`flex items-center gap-4 ${location.pathname === '/doctor' ? 'active-nav' : 'nav-link'}`} style={navStyle(location.pathname === '/doctor')}>
            <Stethoscope size={20} /> Dr. Dashboard
          </Link>
          <Link to="/prescriptions" className={`flex items-center gap-4 ${location.pathname === '/prescriptions' ? 'active-nav' : 'nav-link'}`} style={navStyle(location.pathname === '/prescriptions')}>
            <Pill size={20} /> Prescriptions
          </Link>
          <Link to="/billing" className={`flex items-center gap-4 ${location.pathname === '/billing' ? 'active-nav' : 'nav-link'}`} style={navStyle(location.pathname === '/billing')}>
            <DollarSign size={20} /> Billing
          </Link>
          <Link to="/chat" className={`flex items-center gap-4 ${location.pathname === '/chat' ? 'active-nav' : 'nav-link'}`} style={navStyle(location.pathname === '/chat')} >
            <MessageSquareHeart size={20} /> AI Assistant
          </Link>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main style={{ marginLeft: '280px', flex: 1, padding: '2rem', width: '100%' }}>
        <header className="flex justify-between items-center mb-8 glass" style={{ padding: '1rem 2rem', borderRadius: 'var(--radius-lg)' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Patient Management System</h2>
          <div className="flex items-center gap-4">
            <div style={{ background: 'var(--primary-dark)', color: 'white', padding: '0.5rem 1rem', borderRadius: '9999px', fontSize: '0.875rem' }}>
              Admin Portal
            </div>
          </div>
        </header>
        
        <div className="animate-fade-in">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/new" element={<AddPatient />} />
            <Route path="/patient/:id" element={<PatientDetails />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/doctor" element={<DoctorDashboard />} />
            <Route path="/prescriptions" element={<Prescriptions />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/chat" element={<Chatbot />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

const navStyle = (isActive) => ({
  padding: '1rem',
  borderRadius: 'var(--radius-md)',
  textDecoration: 'none',
  color: isActive ? 'white' : 'var(--text-muted)',
  background: isActive ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'transparent',
  fontWeight: '500',
  transition: 'all 0.3s ease',
  boxShadow: isActive ? '0 4px 14px 0 rgba(14, 165, 233, 0.39)' : 'none',
});

export default App;
