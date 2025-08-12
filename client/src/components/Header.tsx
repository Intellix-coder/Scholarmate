import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-secondary/95' : 'glass-effect'
      }`}
    >
      <nav className="px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center text-white font-black text-lg">
              N
            </div>
            <span className="text-2xl font-black text-white">Netora</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-white/90 hover:text-white font-medium transition-all duration-300 hover:scale-105"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="text-white/90 hover:text-white font-medium transition-all duration-300 hover:scale-105"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('scholarmate')}
              className="text-white/90 hover:text-white font-medium transition-all duration-300 hover:scale-105"
            >
              ScholarMate
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-white text-primary px-6 py-2 rounded-full font-semibold hover:bg-white/90 transition-all duration-300 hover:scale-105"
            >
              Contact
            </button>
          </div>
          
          <button 
            className="md:hidden text-white text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-effect">
          <div className="px-6 py-4 space-y-4">
            <button 
              onClick={() => scrollToSection('about')}
              className="block text-white/90 hover:text-white font-medium w-full text-left"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="block text-white/90 hover:text-white font-medium w-full text-left"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('scholarmate')}
              className="block text-white/90 hover:text-white font-medium w-full text-left"
            >
              ScholarMate
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block text-white/90 hover:text-white font-medium w-full text-left"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
