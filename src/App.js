import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import AdminDashboard from './components/AdminDashboard';
import MachineView from './components/MachineView';

function App() {
  return (
    <Router>
      <div className="container mx-auto p-4">
        <Routes>
          {/* Dans une vraie application, cette route serait protégée par un mot de passe */}
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/machine/:id" element={<MachineView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
