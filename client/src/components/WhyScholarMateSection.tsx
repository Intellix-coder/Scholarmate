export default function WhyScholarMateSection() {
  return (
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6">Why ScholarMate?</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">The Challenge</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-6 h-6 bg-red-500 rounded-full flex-shrink-0 mt-1 mr-4"></div>
                <p className="text-gray-700 leading-relaxed">Limited access to quality educational resources in rural and underserved communities</p>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-red-500 rounded-full flex-shrink-0 mt-1 mr-4"></div>
                <p className="text-gray-700 leading-relaxed">Inconsistent internet connectivity affecting online learning</p>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-red-500 rounded-full flex-shrink-0 mt-1 mr-4"></div>
                <p className="text-gray-700 leading-relaxed">Lack of personalized learning support for individual students</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Solution</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-6 h-6 bg-green-500 rounded-full flex-shrink-0 mt-1 mr-4"></div>
                <p className="text-gray-700 leading-relaxed">Offline-first mobile platform that works without internet connection</p>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-green-500 rounded-full flex-shrink-0 mt-1 mr-4"></div>
                <p className="text-gray-700 leading-relaxed">AI-powered tutor Sophie providing 24/7 personalized learning support</p>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-green-500 rounded-full flex-shrink-0 mt-1 mr-4"></div>
                <p className="text-gray-700 leading-relaxed">Content designed specifically for African students and curriculum</p>
              </div>
            </div>
          </div>
        </div>

        {/* Launch Timeline */}
        <div className="text-center bg-white p-12 rounded-3xl custom-shadow">
          <h3 className="text-4xl font-bold gradient-text mb-8">Coming Soon</h3>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            ScholarMate is currently in final development and testing phase. Be among the first to experience the future of education in Africa.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-code text-primary text-2xl"></i>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Development</h4>
              <p className="text-gray-600">Platform development and AI tutor training</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '95%' }}></div>
              </div>
              <p className="text-sm text-green-600 mt-2">95% Complete</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-flask text-primary text-2xl"></i>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Testing</h4>
              <p className="text-gray-600">Beta testing with select schools and students</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                <div className="bg-primary h-2 rounded-full" style={{ width: '70%' }}></div>
              </div>
              <p className="text-sm text-primary mt-2">70% Complete</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-rocket text-primary text-2xl"></i>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Launch</h4>
              <p className="text-gray-600">Public release for all students</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
                <div className="bg-gray-400 h-2 rounded-full" style={{ width: '20%' }}></div>
              </div>
              <p className="text-sm text-gray-600 mt-2">Coming 2025</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}