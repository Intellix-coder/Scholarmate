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
          
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">Introducing ScholarMate</h2>
          <div className="w-24 h-1 bg-white/50 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Netora's flagship EdTech platform, built to meet the learning needs of secondary and advanced-level students across Africa. It delivers curriculum-aligned lessons, interactive quizzes, and a powerful offline AI tutor—all designed for mobile-first access. Through gamification, discussion forums, and multilingual support, ScholarMate ensures every learner can study anytime, anywhere—whether connected or offline.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Product Features */}
          <div className="space-y-8">
            <div className="glass-effect p-8 rounded-3xl hover-lift transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-book-open text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Comprehensive Curriculum</h3>
                  <p className="text-white/80 leading-relaxed">Complete O and A level syllabi aligned with ZIMSEC, Cambridge, and other African examination boards.</p>
                </div>
              </div>
            </div>
            
            <div className="glass-effect p-8 rounded-3xl hover-lift transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-users text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Peer Learning Network</h3>
                  <p className="text-white/80 leading-relaxed">Connect with fellow students, form study groups, and collaborate on projects with advanced social learning features.</p>
                </div>
              </div>
            </div>
            
            <div className="glass-effect p-8 rounded-3xl hover-lift transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-trophy text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Gamified Experience</h3>
                  <p className="text-white/80 leading-relaxed">Earn points, unlock achievements, and compete on leaderboards while mastering your subjects.</p>
                </div>
              </div>
            </div>
            
            <div className="glass-effect p-8 rounded-3xl hover-lift transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-chart-line text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Progress Tracking & Analytics</h3>
                  <p className="text-white/80 leading-relaxed">Advanced learning analytics to track performance, identify knowledge gaps, and personalize learning paths for optimal academic growth.</p>
                </div>
              </div>
            </div>
            
            <div className="glass-effect p-8 rounded-3xl hover-lift transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-map-marked-alt text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Local Contextualisation</h3>
                  <p className="text-white/80 leading-relaxed">Content adapted for African contexts with local examples, case studies, and culturally relevant learning materials that resonate with students.</p>
                </div>
              </div>
            </div>
            
            <div className="glass-effect p-8 rounded-3xl hover-lift transition-all duration-300">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-video text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">Multimedia Learning Methods</h3>
                  <p className="text-white/80 leading-relaxed">Rich learning experiences through videos, interactive simulations, audio content, and visual aids that cater to different learning styles.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Product Mockup */}
          <div className="relative">
            <div className="w-full max-w-md mx-auto">
              <div className="relative">
                <div className="w-80 h-96 bg-white/10 rounded-3xl mx-auto backdrop-blur-lg border border-white/20 p-4">
                  <div className="w-full h-full bg-gradient-to-b from-white to-light-bg rounded-2xl p-6 relative overflow-hidden">
                    {/* App interface mockup */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="text-primary font-bold text-lg">ScholarMate</div>
                      <div className="w-8 h-8 bg-primary rounded-full"></div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="h-12 bg-primary/10 rounded-xl flex items-center px-4">
                        <div className="w-6 h-6 bg-primary/30 rounded mr-3"></div>
                        <div className="text-sm text-gray-700">Mathematics Chapter 5</div>
                      </div>
                      <div className="h-12 bg-secondary/10 rounded-xl flex items-center px-4">
                        <div className="w-6 h-6 bg-secondary/30 rounded mr-3"></div>
                        <div className="text-sm text-gray-700">Physics - Mechanics</div>
                      </div>
                      <div className="h-12 bg-accent/30 rounded-xl flex items-center px-4">
                        <div className="w-6 h-6 bg-accent/60 rounded mr-3"></div>
                        <div className="text-sm text-gray-700">Chemistry Lab Report</div>
                      </div>
                    </div>
                    
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center">
                        <div className="text-white font-medium">Ask Sophie AI</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating UI elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 glass-effect rounded-2xl flex items-center justify-center animate-float">
                  <i className="fas fa-star text-yellow-400 text-2xl"></i>
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 glass-effect rounded-2xl flex items-center justify-center animate-float" style={{ animationDelay: '-3s' }}>
                  <i className="fas fa-heart text-red-400 text-2xl"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* CTA Section */}
        <div className="text-center mt-16">
          <button 
            onClick={() => scrollToSection('contact')}
            className="group bg-white text-primary px-12 py-4 rounded-full font-bold text-xl hover:bg-white/90 transition-all duration-300 hover:scale-105 custom-shadow inline-flex items-center"
          >
            <span className="mr-3">Get Early Access</span>
            <i className="fas fa-rocket group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300"></i>
          </button>
          <p className="text-white/70 mt-4">Join thousands of students already signed up</p>
        </div>
      </div>
    </section>
  );
}
