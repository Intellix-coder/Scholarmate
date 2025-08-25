import LoadingScreen from '@/components/LoadingScreen';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import FeaturesSection from '@/components/FeaturesSection';
import ScholarMateSection from '@/components/ScholarMateSection';
import WhyScholarMateSection from '@/components/WhyScholarMateSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <LoadingScreen />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <ScholarMateSection />
        <WhyScholarMateSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
