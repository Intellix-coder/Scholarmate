import { useEffect } from 'react';
import scholarmateLogo from '@assets/scholarmate-logo_1755001753092.jpg';

export default function ScholarMateSection() {
  useEffect(() => {
    // Load particles.js for second particle system
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js';
    script.onload = () => {
      if (window.particlesJS) {
        window.particlesJS('particles-js-2', {
          particles: {
            number: { value: 50 },
            color: { value: '#ffffff' },
            shape: { type: 'circle' },
            opacity: { value: 0.3 },
            size: { value: 2 },
            move: { enable: true, speed: 2 }
          }
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="scholarmate" className="py-20 hero-gradient relative overflow-hidden">
      <div id="particles-js-2"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          {/* ScholarMate Logo */}
          <div className="w-48 h-32 mx-auto bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-lg border border-white/20 mb-8 p-4">
            <img 
              src={scholarmateLogo} 
              alt="ScholarMate Logo" 
              className="h-full w-auto max-w-full object-contain"
            />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">Revolutionizing Learning in Africa</h2>
          <div className="w-24 h-1 bg-white/50 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Access engaging lessons, quizzes, notes, and AI tutoring anytime, anywhere. ScholarMate delivers comprehensive O and A level education through innovative mobile-first technology designed specifically for African students.
          </p>
        </div>
        
        {/* Hero Content */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h3 className="text-2xl text-white/90 mb-4">Access engaging lessons, quizzes, notes, and AI tutoring</h3>
            <p className="text-white/80 text-lg mb-8">Study anytime, anywhere with our comprehensive mobile-first platform designed specifically for African students.</p>
            <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105">
              Get Started
            </button>
          </div>
          <div className="relative">
            <div className="w-full h-80 bg-gradient-to-br from-white/10 to-primary/20 rounded-3xl flex items-center justify-center backdrop-blur-lg border border-white/20">
              <div className="text-center">
                <img 
                  src={scholarmateLogo} 
                  alt="ScholarMate Logo" 
                  className="h-24 w-auto mx-auto mb-4 drop-shadow-lg"
                />
                <p className="text-white/90 text-lg font-medium">Empowering African Students</p>
                <p className="text-white/70 text-sm mt-2">Mobile-First Learning Platform</p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Features Grid */}
        <div className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-graduation-cap text-primary text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Curriculum-Aligned Lessons</h3>
              <p className="text-white/80">Manage topics easily</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-robot text-primary text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Offline AI Tutor: Sophie</h3>
              <p className="text-white/80">Interactive learning support</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-trophy text-primary text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Gamification & Collaboration</h3>
              <p className="text-white/80">Track your progress</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-comments text-primary text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Discussion Forums</h3>
              <p className="text-white/80">Learn together</p>
            </div>
          </div>
        </div>

        {/* Detailed Features Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Feature List */}
          <div className="space-y-8">
            <div className="glass-effect p-6 rounded-2xl hover-lift transition-all duration-300">
              <h3 className="text-xl font-bold text-white mb-3">Complete O & A Level Coverage</h3>
              <p className="text-white/80 leading-relaxed">Full syllabi aligned with ZIMSEC, Cambridge, and African examination boards with interactive content designed for mobile learning.</p>
            </div>
            
            <div className="glass-effect p-6 rounded-2xl hover-lift transition-all duration-300">
              <h3 className="text-xl font-bold text-white mb-3">Smart Analytics</h3>
              <p className="text-white/80 leading-relaxed">Track learning progress, identify knowledge gaps, and receive personalized recommendations to improve academic performance.</p>
            </div>
            
            <div className="glass-effect p-6 rounded-2xl hover-lift transition-all duration-300">
              <h3 className="text-xl font-bold text-white mb-3">Local Context</h3>
              <p className="text-white/80 leading-relaxed">Content featuring African examples, case studies, and culturally relevant materials that connect with students' everyday experiences.</p>
            </div>
            
            <div className="glass-effect p-6 rounded-2xl hover-lift transition-all duration-300">
              <h3 className="text-xl font-bold text-white mb-3">Multimedia Content</h3>
              <p className="text-white/80 leading-relaxed">Videos, simulations, audio lessons, and interactive visuals that accommodate different learning preferences and styles.</p>
            </div>
          </div>
          
          {/* Student Success Stories */}
          <div className="space-y-8">
            <div className="glass-effect p-6 rounded-2xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <div>
                  <p className="text-white/90 leading-relaxed mb-2">"The platform has transformed the way I study. I love the interactive lessons and quizzes!"</p>
                  <p className="text-white/70 text-sm">Tadiwa M., A-Level Student</p>
                </div>
              </div>
            </div>
            
            <div className="glass-effect p-6 rounded-2xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary/30 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <div>
                  <p className="text-white/90 leading-relaxed mb-2">"Sophie, the AI tutor, is incredibly helpful. I get instant answers to my questions."</p>
                  <p className="text-white/70 text-sm">Sarah K., O-Level Student</p>
                </div>
              </div>
            </div>
            
            <div className="glass-effect p-6 rounded-2xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/50 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <div>
                  <p className="text-white/90 leading-relaxed mb-2">"The discussion forums are a great way to connect with other students and share ideas."</p>
                  <p className="text-white/70 text-sm">Michael R., A-Level Student</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Join the Learning Revolution */}
        <div className="text-center mt-20">
          <h3 className="text-4xl font-bold text-white mb-8">Join the Learning Revolution</h3>
          <button 
            onClick={() => scrollToSection('contact')}
            className="group bg-white text-primary px-12 py-4 rounded-full font-bold text-xl hover:bg-white/90 transition-all duration-300 hover:scale-105 custom-shadow inline-flex items-center mb-4"
          >
            <span className="mr-3">Get Started</span>
            <i className="fas fa-arrow-right group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300"></i>
          </button>
          <div className="flex items-center justify-center space-x-8 text-white/70">
            <div className="flex items-center">
              <i className="fas fa-map-marker-alt mr-2"></i>
              <span>123 Learning Street, Mutare, Zimbabwe</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-phone mr-2"></i>
              <span>+263 700 123 458</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
