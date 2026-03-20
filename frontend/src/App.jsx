import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Market from './pages/Market';
import MandiPrices from './pages/MandiPrices';
import Predictions from './pages/Predictions';
import FertilizerCalc from './pages/FertilizerCalc';
import Profile from './pages/Profile';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/market" element={<Market />} />
        <Route path="/mandi" element={<MandiPrices />} />
        <Route path="/predictions" element={<Predictions />} />
        <Route path="/fertilizer" element={<FertilizerCalc />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
