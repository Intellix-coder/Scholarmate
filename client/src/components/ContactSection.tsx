import { useState } from 'react';
import { toast } from '@/hooks/use-toast';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Thanks for your interest!",
      description: "We'll notify you when ScholarMate launches 🚀",
    });
    setFormData({ name: '', email: '', role: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6">Stay Connected</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Be the first to know when ScholarMate launches. Join our community of forward-thinking educators and students.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6"></div>
        </div>
        
        {/* Contact Form */}
        <div className="bg-light-bg p-12 rounded-3xl custom-shadow max-w-2xl mx-auto">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Full Name" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-gray-900 font-medium"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address" 
                  required 
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-gray-900 font-medium"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="role" className="sr-only">Role</label>
              <select 
                id="role"
                name="role"
                required 
                value={formData.role}
                onChange={handleChange}
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-gray-900 font-medium"
                aria-label="Role"
              >
                <option value="">I am a...</option>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="parent">Parent</option>
                <option value="administrator">School Administrator</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div>
              <textarea 
                name="message"
                placeholder="Tell us about your interest in ScholarMate..." 
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-gray-900 font-medium resize-none"
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="group w-full bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 custom-shadow"
            >
              <span className="mr-2">Notify Me When It Launches</span>
              <i className="fas fa-paper-plane group-hover:translate-x-1 transition-transform duration-300"></i>
            </button>
          </form>
          
          <p className="text-gray-500 text-sm mt-6">
            We'll never spam you. Unsubscribe at any time.
          </p>
        </div>
        
        {/* Contact Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-envelope text-white text-2xl"></i>
            </div>
            <h3 className="font-bold text-xl text-gray-900 mb-2">Email Us</h3>
            <p className="text-gray-600">zwnetora@gmail.com</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-map-marker-alt text-white text-2xl"></i>
            </div>
            <h3 className="font-bold text-xl text-gray-900 mb-2">Visit Us</h3>
            <p className="text-gray-600">Mutare, Zimbabwe</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-phone text-white text-2xl"></i>
            </div>
            <h3 className="font-bold text-xl text-gray-900 mb-2">Call Us</h3>
            <p className="text-gray-600">+263 700 123 458</p>
          </div>
        </div>
      </div>
    </section>
  );
}
