import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Ubicaciones } from './pages/Ubicaciones';
import { Dashboard } from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/sensor/sensor_1207700558" replace />} />
        <Route path="/ubicaciones" element={<Ubicaciones />} />
        <Route path="/sensor/:sensorId" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;