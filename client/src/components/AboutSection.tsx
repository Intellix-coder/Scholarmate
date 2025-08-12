export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-light-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6">About Netora</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              <span className="font-semibold text-primary">Netora Investment (Pvt) Ltd</span> is an education technology startup based in Zimbabwe, transforming learning for secondary and advanced level students through digital innovation.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our vision is to provide smart, scalable, and locally relevant digital learning platforms to underserved regions, bridging the educational gap across Africa.
            </p>
            
            {/* Mission Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-white p-6 rounded-2xl custom-shadow hover-lift transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-4">
                  <i className="fas fa-lightbulb text-white text-xl"></i>
                </div>
                <h3 className="font-bold text-xl mb-2 text-gray-900">Innovation First</h3>
                <p className="text-gray-600">Cutting-edge technology solutions tailored for African education systems.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl custom-shadow hover-lift transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-4">
                  <i className="fas fa-users text-white text-xl"></i>
                </div>
                <h3 className="font-bold text-xl mb-2 text-gray-900">Community Impact</h3>
                <p className="text-gray-600">Empowering students and educators across underserved communities.</p>
              </div>
            </div>
          </div>
          
          {/* Animated illustration */}
          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
              <i className="fas fa-chalkboard-teacher text-6xl text-primary/30"></i>
              
              {/* Floating elements */}
              <div className="absolute top-8 right-8 w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center animate-float">
                <i className="fas fa-brain text-primary text-xl"></i>
              </div>
              <div className="absolute bottom-8 left-8 w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center animate-float" style={{ animationDelay: '-2s' }}>
                <i className="fas fa-book text-secondary text-lg"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
