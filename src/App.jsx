import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import SmoothScroll from './components/layout/SmoothScroll';
import MouseGlow from './components/ui/MouseGlow';
import PageLoader from './components/ui/PageLoader';
import ScrollProgress from './components/ui/ScrollProgress';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Strengths from './components/sections/Strengths';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#050505] text-white selection:bg-[#4F8CFF]/30 selection:text-[#00E5FF]">
        <AnimatePresence mode="wait">
          {loading && <PageLoader onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        {!loading && (
          <>
            <ScrollProgress />
            <MouseGlow />
            
            <main>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Strengths />
              <Achievements />
              <Contact />
            </main>
          </>
        )}
      </div>
    </SmoothScroll>
  );
}

export default App;
