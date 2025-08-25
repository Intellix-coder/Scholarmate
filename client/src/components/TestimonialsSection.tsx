export default function TestimonialsSection() {

  return (
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6">What Educators Say</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl custom-shadow hover-lift transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                MS
              </div>
              <div>
                <div className="font-bold text-gray-900">Mary Sibanda</div>
                <div className="text-gray-600 text-sm">Mathematics Teacher</div>
              </div>
            </div>
            <p className="text-gray-700 italic leading-relaxed">
              "ScholarMate has completely changed how my students approach mathematics. The platform makes complex concepts much easier to understand."
            </p>
            <div className="flex mt-4">
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-3xl custom-shadow hover-lift transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                JM
              </div>
              <div>
                <div className="font-bold text-gray-900">James Mukamuri</div>
                <div className="text-gray-600 text-sm">Physics Teacher</div>
              </div>
            </div>
            <p className="text-gray-700 italic leading-relaxed">
              "The offline functionality has been incredible for our rural school. Students can now study physics even when internet is poor."
            </p>
            <div className="flex mt-4">
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-3xl custom-shadow hover-lift transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                PM
              </div>
              <div>
                <div className="font-bold text-gray-900">Patricia Moyo</div>
                <div className="text-gray-600 text-sm">School Principal</div>
              </div>
            </div>
            <p className="text-gray-700 italic leading-relaxed">
              "This is exactly what African schools need. The local content and mobile accessibility make learning possible for all our students."
            </p>
            <div className="flex mt-4">
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
              <i className="fas fa-star text-yellow-400"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
