import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import WeatherAdvisory from './pages/WeatherAdvisory';
import CropAdvisory from './pages/CropAdvisory';
import FinancialTools from './pages/FinancialTools';
import FarmingAssistance from './pages/FarmingAssistance';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="farm-connect" element={<Marketplace />} />
          <Route path="climate-monitor" element={<WeatherAdvisory />} />
          <Route path="crop-insights" element={<CropAdvisory />} />
          <Route path="resource-hub" element={<FinancialTools />} />
          <Route path="smart-assistant" element={<FarmingAssistance />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;