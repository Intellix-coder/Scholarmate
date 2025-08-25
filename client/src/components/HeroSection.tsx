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
            number: { value: 120, density: { enable: true, value_area: 800 } },
            color: { value: ['#ffffff', '#0066ff', '#4da6ff'] },
            shape: { 
              type: ['circle', 'triangle'],
              stroke: { width: 0, color: '#ffffff' }
            },
            opacity: { 
              value: 0.6, 
              random: true,
              anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false }
            },
            size: { 
              value: 4, 
              random: true,
              anim: { enable: true, speed: 2, size_min: 0.5, sync: false }
            },
            line_linked: {
              enable: true,
              distance: 200,
              color: '#ffffff',
              opacity: 0.3,
              width: 1
            },
            move: {
              enable: true,
              speed: 3,
              direction: 'none',
              random: true,
              straight: false,
              out_mode: 'out',
              bounce: false,
              attract: { enable: true, rotateX: 600, rotateY: 1200 }
            }
          },
          interactivity: {
            detect_on: 'canvas',
            events: {
              onhover: { enable: true, mode: 'grab' },
              onclick: { enable: true, mode: 'push' },
              resize: true
            },
            modes: {
              grab: { distance: 300, line_linked: { opacity: 0.8 } },
              push: { particles_nb: 4 }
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
      
      {/* Background gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '-3s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/5 to-secondary/5 rounded-full blur-3xl animate-pulse"></div>
      
      <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
        {/* Enhanced logo container with floating elements */}
        <div className="mb-12 opacity-100 animate-fade-in-up relative">
          <div className="w-56 h-36 mx-auto bg-white/15 rounded-3xl flex items-center justify-center backdrop-blur-xl border border-white/30 shadow-2xl p-6 relative overflow-hidden">
            {/* Inner glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 rounded-3xl"></div>
            <img 
              src={netoraLogo} 
              alt="Netora Logo" 
              className="h-full w-auto max-w-full object-contain relative z-10 drop-shadow-lg"
            />
            
            {/* Floating decorative elements */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-white/20 rounded-full animate-ping"></div>
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-blue-300/30 rounded-full animate-pulse"></div>
          </div>
          
          {/* Orbiting elements around logo */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8">
            <div className="w-16 h-16 bg-white/10 rounded-2xl backdrop-blur-lg flex items-center justify-center animate-float border border-white/20">
              <i className="fas fa-graduation-cap text-white text-xl"></i>
            </div>
          </div>
          <div className="absolute bottom-0 right-1/4 transform translate-y-8">
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl backdrop-blur-lg flex items-center justify-center animate-float border border-blue-300/30" style={{ animationDelay: '-2s' }}>
              <i className="fas fa-rocket text-white text-lg"></i>
            </div>
          </div>
          <div className="absolute bottom-0 left-1/4 transform translate-y-8">
            <div className="w-14 h-14 bg-white/10 rounded-xl backdrop-blur-lg flex items-center justify-center animate-float border border-white/20" style={{ animationDelay: '-4s' }}>
              <i className="fas fa-lightbulb text-white text-lg"></i>
            </div>
          </div>
        </div>
        
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-6 opacity-100 animate-fade-in-up leading-none">
            <span className="inline-block animate-slide-in-right">Smart</span>{' '}
            <span className="inline-block animate-slide-in-left" style={{ animationDelay: '0.2s' }}>Solutions,</span><br />
            <span className="gradient-text bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-200 to-blue-400 inline-block animate-fade-in-up" style={{ animationDelay: '0.4s' }}>Real Impact</span>
          </h1>
          
          {/* Decorative line */}
          <div className="flex justify-center mb-8">
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent rounded-full animate-pulse"></div>
          </div>
        </div>
        
        <p className="text-xl md:text-2xl lg:text-3xl text-white/95 mb-12 max-w-4xl mx-auto font-light leading-relaxed opacity-100 animate-fade-in-up drop-shadow-lg">
          Democratizing access to quality education across Africa through innovative digital platforms that <span className="font-semibold text-blue-200">empower students</span> to reach their full potential.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center opacity-100 animate-fade-in-up mb-16">
          <button 
            onClick={() => scrollToSection('scholarmate')}
            className="group relative bg-white text-primary px-10 py-5 rounded-full font-bold text-xl hover:bg-white/95 transition-all duration-300 hover:scale-110 shadow-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center">
              <i className="fas fa-play mr-3 group-hover:scale-110 transition-transform duration-300"></i>
              Discover ScholarMate
              <i className="fas fa-arrow-right ml-3 group-hover:translate-x-2 transition-transform duration-300"></i>
            </span>
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="group relative bg-white/15 text-white px-10 py-5 rounded-full font-bold text-xl border-2 border-white/30 backdrop-blur-xl hover:bg-white/25 hover:border-white/50 transition-all duration-300 hover:scale-110 shadow-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center">
              <i className="fas fa-bell mr-3 group-hover:animate-pulse"></i>
              Get Early Access
              <i className="fas fa-star ml-3 group-hover:rotate-12 transition-transform duration-300"></i>
            </span>
          </button>
        </div>
        
        {/* Enhanced floating stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 opacity-100 animate-fade-in-up">
          <div className="group glass-effect p-8 rounded-3xl hover-lift transition-all duration-500 border border-white/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-2">
                  <i className="fas fa-users text-white text-2xl"></i>
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-black text-white mb-3 group-hover:scale-110 transition-transform duration-300">50K+</div>
              <div className="text-white/90 text-lg font-medium">Students Empowered</div>
              <div className="text-white/60 text-sm mt-1">Across Zimbabwe & Beyond</div>
            </div>
          </div>
          <div className="group glass-effect p-8 rounded-3xl hover-lift transition-all duration-500 border border-white/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-blue-400/20 rounded-2xl flex items-center justify-center mb-2">
                  <i className="fas fa-book-open text-white text-2xl"></i>
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-black text-white mb-3 group-hover:scale-110 transition-transform duration-300">15+</div>
              <div className="text-white/90 text-lg font-medium">Subjects Covered</div>
              <div className="text-white/60 text-sm mt-1">O & A Level Curriculum</div>
            </div>
          </div>
          <div className="group glass-effect p-8 rounded-3xl hover-lift transition-all duration-500 border border-white/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-2">
                  <i className="fas fa-trophy text-white text-2xl"></i>
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-black text-white mb-3 group-hover:scale-110 transition-transform duration-300">98%</div>
              <div className="text-white/90 text-lg font-medium">Success Rate</div>
              <div className="text-white/60 text-sm mt-1">Student Achievement</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center animate-bounce">
          <div className="text-white/70 text-sm mb-2 font-medium">Explore More</div>
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-lg border border-white/20">
            <i className="fas fa-chevron-down text-white text-xl"></i>
          </div>
        </div>
      </div>
      
      {/* Additional floating decorative elements */}
      <div className="absolute top-1/4 left-8 w-4 h-4 bg-white/20 rounded-full animate-ping"></div>
      <div className="absolute top-1/3 right-16 w-6 h-6 bg-blue-300/30 rounded-full animate-pulse" style={{ animationDelay: '-1s' }}></div>
      <div className="absolute bottom-1/4 left-16 w-3 h-3 bg-white/30 rounded-full animate-ping" style={{ animationDelay: '-2s' }}></div>
      <div className="absolute bottom-1/3 right-8 w-5 h-5 bg-blue-400/20 rounded-full animate-pulse" style={{ animationDelay: '-3s' }}></div>
    </section>
  );
}
