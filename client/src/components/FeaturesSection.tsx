export default function FeaturesSection() {
  const features = [
    {
      icon: 'fas fa-wifi-slash',
      title: 'Offline Access',
      description: 'Access content and AI assistance without internet connection, ensuring learning never stops.'
    },
    {
      icon: 'fas fa-robot',
      title: 'AI Tutor - Sophie',
      description: 'Interactive AI guidance, quizzes, and explanations — your personal learning assistant.'
    },
    {
      icon: 'fas fa-brain',
      title: 'Adaptive Learning',
      description: 'Personalized learning paths tailored to each student\'s pace and learning style.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Parental Insights',
      description: 'Track progress, monitor topics covered, and benchmark performance with detailed analytics.'
    }
  ];

  const additionalFeatures = [
    {
      icon: 'fas fa-mobile-alt',
      title: 'Mobile-First Design',
      description: 'Optimized for smartphones and tablets used by African students.'
    },
    {
      icon: 'fas fa-language',
      title: 'Local Languages',
      description: 'Content available in multiple African languages for better comprehension.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Safe Learning',
      description: 'Secure, ad-free environment designed specifically for student safety.'
    }
  ];

  return (
    <section id="features" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6">Why Choose Us?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">Experience the future of education with our innovative platform designed for African students.</p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group bg-light-bg p-8 rounded-3xl hover-lift transition-all duration-500 hover:bg-white hover:shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <i className={`${feature.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {additionalFeatures.map((feature, index) => (
            <div key={index} className="text-center p-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <i className={`${feature.icon} text-primary text-3xl`}></i>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
