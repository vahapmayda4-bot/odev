import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import VeriTablosu from './pages/VeriTablosu';
import DovizCevirici from './pages/DovizCevirici'; // Yeni sayfamızı import ettik

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen font-sans bg-slate-100">
        <Sidebar />
        <div className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tablo" element={<VeriTablosu />} />
            {/* Çevirici sayfasının rotasını ekledik */}
            <Route path="/cevirici" element={<DovizCevirici />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App;