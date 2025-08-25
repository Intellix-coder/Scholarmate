import netoraLogo from '@assets/netora-logo_1755001753090.jpg';

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-secondary text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src={netoraLogo} 
                alt="Netora Logo" 
                className="h-10 w-auto"
              />
            </div>
            <p className="text-white/70 leading-relaxed">
              Transforming education across Africa through innovative digital solutions that empower students to reach their full potential.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-white/70 hover:text-white transition-colors duration-300 text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('features')}
                  className="text-white/70 hover:text-white transition-colors duration-300 text-left"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('scholarmate')}
                  className="text-white/70 hover:text-white transition-colors duration-300 text-left"
                >
                  ScholarMate
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-white/70 hover:text-white transition-colors duration-300 text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          {/* Products */}
          <div>
            <h3 className="font-bold text-xl mb-4">Products</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors duration-300">ScholarMate Platform</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors duration-300">Sophie AI Tutor</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors duration-300">Teacher Dashboard</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors duration-300">Parent Portal</a></li>
            </ul>
          </div>
          
          {/* Support */}
          <div>
            <h3 className="font-bold text-xl mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-white/70 hover:text-white transition-colors duration-300">Help Center</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors duration-300">Privacy Policy</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors duration-300">Terms of Service</a></li>
              <li><a href="#" className="text-white/70 hover:text-white transition-colors duration-300">Documentation</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/70">
            © 2025 Netora Investment (Pvt) Ltd. All rights reserved. | Made with ❤️ for African Education
          </p>
        </div>
      </div>
    </footer>
  );
}
