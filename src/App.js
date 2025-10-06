import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './componentes/NavBar.jsx';
import Home from './paginas/Home.jsx';
import Contacto from './paginas/Contacto.jsx';
import Servicios from './paginas/Servicios.jsx';
import API from './paginas/API.jsx';
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/api" element={<API />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
