import { useEffect } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Achievements } from './components/Achievements';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  useEffect(() => {
    // Set page title
    document.title = 'Djibril || Portfolio';

    // Create and set favicon
    const favicon = document.querySelector("link[rel*='icon']") as HTMLLinkElement || document.createElement('link');
    favicon.type = 'image/svg+xml';
    favicon.rel = 'icon';
    
    // Create green code icon SVG
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <rect width="100" height="100" fill="#0a0a0a"/>
        <path d="M30 25 L15 50 L30 75" stroke="#22c55e" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M70 25 L85 50 L70 75" stroke="#22c55e" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="55" y1="20" x2="45" y2="80" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/>
      </svg>
    `;
    
    favicon.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
    document.head.appendChild(favicon);
  }, []);

  return (
    <div className="size-full bg-[#0a0a0a] overflow-x-hidden">
      <Hero />
      <About />
      <Skills />
      <Achievements />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}