import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Nav from './Nav';
import Home from './Home';
import Footer from './Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--label-primary)',
      }}
    >
      <Nav activeSection={activeSection} setActiveSection={setActiveSection} />
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
