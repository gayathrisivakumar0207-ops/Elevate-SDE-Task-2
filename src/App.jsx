
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Request from './pages/Request';
import Track from './pages/Track';
import Verify from './pages/Verify';
import AdminLogin from './pages/AdminLogin';
import Applications from './pages/Applications';
import Certificates from './pages/Certificates';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/request" element={<Request />} />
      <Route path="/track" element={<Track />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/applications" element={<Applications />} />
      <Route path="/admin/certificates" element={<Certificates />} />
    </Routes>
  );
}

export default App;
