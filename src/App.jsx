import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import IntroAnimation from './components/IntroAnimation';
import CustomCursor from './components/CustomCursor';
import ParticlesBackground from './components/ParticlesBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#0A2540]">
        {/* Stripe-style blurred pastel mesh gradient backdrop */}
        <div
          aria-hidden="true"
          className="stripe-mesh-bg pointer-events-none fixed inset-0 z-0"
        />
        {/* Full-page seamless hexagonal honeycomb pattern */}
        <div
          aria-hidden="true"
          className="geometry-gradient-layer pointer-events-none fixed inset-0 z-0"
        />

        {!introDone && <IntroAnimation onFinish={() => setIntroDone(true)} />}

        <CustomCursor />
        <ParticlesBackground />

        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
