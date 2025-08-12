import { useEffect } from 'react';
import netoraLogo from '@assets/netora-logo_1755001753090.jpg';

declare global {
  interface Window {
    particlesJS: any;
  }
}

export default function HeroSection() {
  useEffect(() => {
    // Load particles.js
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js';
    script.onload = () => {
      if (window.particlesJS) {
        window.particlesJS('particles-js', {
          particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: '#ffffff' },
            shape: { type: 'circle' },
            opacity: { value: 0.5, random: false },
            size: { value: 3, random: true },
            line_linked: {
              enable: true,
              distance: 150,
              color: '#ffffff',
              opacity: 0.4,
              width: 1
            },
            move: {
              enable: true,
              speed: 6,
              direction: 'none',
              random: false,
              straight: false,
              out_mode: 'out',
              bounce: false
            }
          },
          interactivity: {
            detect_on: 'canvas',
            events: {
              onhover: { enable: true, mode: 'repulse' },
              onclick: { enable: true, mode: 'push' },
              resize: true
            }
          },
          retina_detect: true
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      <div id="particles-js"></div>
      <div className="floating-elements"></div>
      
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Animated logo container */}
        <div className="mb-8 opacity-100 animate-fade-in-up">
          <div className="w-48 h-32 mx-auto bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-lg border border-white/20 animate-pulse-slow p-4">
            <img 
              src={netoraLogo} 
              alt="Netora Logo" 
              className="h-full w-auto max-w-full object-contain"
            />
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black text-white mb-6 opacity-100 animate-fade-in-up">
          Smart Solutions,<br />
          <span className="gradient-text bg-clip-text text-transparent bg-gradient-to-r from-white to-accent">Real Impact</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto font-light leading-relaxed opacity-100 animate-fade-in-up">
          Democratizing access to quality education across Africa through innovative digital platforms that empower students to reach their full potential.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-100 animate-fade-in-up">
          <button 
            onClick={() => scrollToSection('scholarmate')}
            className="group bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-white/90 transition-all duration-300 hover:scale-105 custom-shadow"
          >
            <span className="mr-2">Discover ScholarMate</span>
            <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform duration-300"></i>
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="group bg-white/10 text-white px-8 py-4 rounded-full font-bold text-lg border border-white/20 backdrop-blur-lg hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            <span className="mr-2">Get Notified</span>
            <i className="fas fa-bell group-hover:animate-pulse"></i>
          </button>
        </div>
        
        {/* Floating stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 opacity-100 animate-fade-in-up">
          <div className="glass-effect p-6 rounded-2xl hover-lift transition-all duration-300">
            <div className="text-3xl font-black text-white mb-2">50K+</div>
            <div className="text-white/80">Students Empowered</div>
          </div>
          <div className="glass-effect p-6 rounded-2xl hover-lift transition-all duration-300">
            <div className="text-3xl font-black text-white mb-2">15+</div>
            <div className="text-white/80">Subjects Covered</div>
          </div>
          <div className="glass-effect p-6 rounded-2xl hover-lift transition-all duration-300">
            <div className="text-3xl font-black text-white mb-2">98%</div>
            <div className="text-white/80">Success Rate</div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i className="fas fa-chevron-down text-white text-2xl"></i>
      </div>
    </section>
  );
}
