export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Mary Sibanda',
      role: 'Mathematics Teacher',
      initials: 'MS',
      content: 'ScholarMate has revolutionized how my students engage with mathematics. The AI tutor Sophie provides personalized support that I can\'t offer to each student individually.'
    },
    {
      name: 'James Mukamuri',
      role: 'Physics Teacher',
      initials: 'JM',
      content: 'The offline functionality is a game-changer for rural schools. Students can continue learning even without reliable internet access.'
    },
    {
      name: 'Patricia Moyo',
      role: 'School Principal',
      initials: 'PM',
      content: 'Netora\'s approach to education technology is exactly what African schools need - locally relevant, accessible, and effective.'
    }
  ];

  return (
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6">What Educators Say</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl custom-shadow hover-lift transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.role}</div>
                </div>
              </div>
              <p className="text-gray-700 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-yellow-400"></i>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
