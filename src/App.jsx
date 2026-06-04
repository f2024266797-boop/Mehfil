import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Leadership from './components/Leadership';
import Schedule from './components/Schedule';
import SchedulePage from './components/SchedulePage';
import Contact from './components/Contact';
import MonthlyGathering from './components/MonthlyGathering';
import Footer from './components/Footer';

// Scroll to top helper component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// A component to hold the home page sections
const Home = () => (
  <main>
    <Hero />
    <Leadership />
    <Schedule />
    <div className="container" style={{ paddingBottom: '96px', paddingTop: '96px' }}>
      <div className="tapered-divider"></div>
    </div>
  </main>
);

function App() {
  useEffect(() => {
    const handleMouseMove = (e) => {
      const amount = 20;
      const x = (e.clientX / window.innerWidth - 0.5) * amount;
      const y = (e.clientY / window.innerHeight - 0.5) * amount;
      
      const cards = document.querySelectorAll('.gold-border');
      cards.forEach(card => {
        card.style.transform = `perspective(1000px) rotateX(${-y*0.1}deg) rotateY(${x*0.1}deg)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-container islamic-pattern">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/monthly-gathering" element={<MonthlyGathering />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
