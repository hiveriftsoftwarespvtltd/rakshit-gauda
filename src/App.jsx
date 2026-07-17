import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Blog from './pages/Team';
import Contact from './pages/Contact';
import VirtualCFO from './pages/services/VirtualCFO';
import Audit from './pages/services/Audit';
import Taxation from './pages/services/Taxation';
import FinancialAdvisory from './pages/services/FinancialAdvisory';
import MSMEFunding from './pages/services/MSMEFunding';
import StartupAdvisory from './pages/services/StartupAdvisory';
import ProcessEngineering from './pages/services/ProcessEngineering';

import Preloader from './components/Preloader';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services/virtual-cfo" element={<VirtualCFO />} />
        <Route path="/services/audit" element={<Audit />} />
        <Route path="/services/taxation" element={<Taxation />} />
        <Route path="/services/financial-advisory" element={<FinancialAdvisory />} />
        <Route path="/services/msme-funding" element={<MSMEFunding />} />
        <Route path="/services/startup-advisory" element={<StartupAdvisory />} />
        <Route path="/services/process-engineering" element={<ProcessEngineering />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader />}
      </AnimatePresence>
      
      {!loading && (
        <Router>
          <ScrollToTop />
          <MainLayout>
            <AnimatedRoutes />
          </MainLayout>
        </Router>
      )}
    </>
  );
}

export default App;
