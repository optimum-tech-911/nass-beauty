import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileCTA } from './components/MobileCTA';
import { SmoothScroll } from './components/SmoothScroll';

import { Home } from './pages/Home';
import { Soins } from './pages/Soins';
import { Cures } from './pages/Cures';
import { Tarifs } from './pages/Tarifs';
import { About } from './pages/About';

function App() {
  const location = useLocation();

  return (
    <SmoothScroll>
      <div className="font-sans text-cream bg-espresso min-h-screen selection:bg-taupe/50 selection:text-white">
        <Header />
        
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/soins" element={<Soins />} />
              <Route path="/cures" element={<Cures />} />
              <Route path="/tarifs" element={<Tarifs />} />
              <Route path="/a-propos" element={<About />} />
            </Routes>
          </motion.main>
        </AnimatePresence>

        <Footer />
        <MobileCTA />
      </div>
    </SmoothScroll>
  );
}

export default App;
