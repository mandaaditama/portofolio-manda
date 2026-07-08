// src/App.jsx
import { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Hero from './section/Hero';
import About from './section/About';
import Skills from './section/Skills';
import Projects from './section/Projects';
import Experience from './section/Experience';
import Certification from './section/Certification';
import Contact from './section/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Mengatur durasi splash screen (misal: 2 detik)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); 
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white text-[#2D4B36] min-h-screen">
      {isLoading ? (
        <SplashScreen />
      ) : (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Certification />
            <Contact />
          </main>
        </>
      )}
    </div>
  );
}

export default App;