import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import IngredientsSection from '@/components/IngredientsSection';
import ProjectCarousel from '@/components/ProjectCarousel';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <IngredientsSection />
        <ProjectCarousel />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
