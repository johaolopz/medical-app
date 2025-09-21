import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PatientsPage from './features/patients/pages/PatientsPage';
import AppointmentsPage from './features/appointments/pages/AppointmentsPage';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';

const Home: React.FC = () => (
  <div style={{ padding: 24 }}>
    <h1>Medical App</h1>
    <p>Welcome to the medical administration app.</p>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="app">
      <Header />
      <main className="main-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/patients" element={<PatientsPage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
