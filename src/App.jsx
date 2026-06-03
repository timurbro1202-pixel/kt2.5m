import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Импортируем страницы из твоей папки assets
import Home from './assets/Home.jsx';
import Detail from './assets/Detail.jsx';
import About from './assets/About.jsx';

function App() {
  return (
    <Router>
      <div style={{ fontFamily: 'sans-serif', margin: 0, padding: 0, boxSizing: 'border-box', minHeight: '100vh', background: '#f5f7fa' }}>
        
        {/* Навигационная панель (Шапка) */}
        <nav style={{ display: 'flex', gap: '20px', padding: '15px 30px', background: '#2c3e50', color: '#fff', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <div style={{ marginRight: 'auto', fontSize: '20px', fontWeight: 'bold', letterSpacing: '1px' }}>
            🚀 Task Manager
          </div>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px' }}>Главная</Link>
          <Link to="/about" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px' }}>О проекте</Link>
        </nav>

        {/* Контент текущей страницы */}
        <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/task/:id" element={<Detail />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>

        {/* Всплывающие уведомления */}
        <ToastContainer position="top-right" autoClose={2500} hideProgressBar={false} />
      </div>
    </Router>
  );
}

export default App;