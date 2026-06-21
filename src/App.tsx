import { HeroSection } from './components/HeroSection';
import { ScrollPinnedShowcase } from './components/ScrollPinnedShowcase';
import { CategoryCards } from './components/CategoryCards';
import { SplitReveal } from './components/SplitReveal';
import { LifestyleGallery } from './components/LifestyleGallery';
import { FeaturesSection } from './components/FeaturesSection';
import { FooterCTA } from './components/FooterCTA';

export default function App() {
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="relative min-h-screen bg-white">
      {/* 
        AURA PREMIUM TISSUE & HYGIENE LANDING PAGE
        An agency-quality modern multi-layered scroll experience
      */}

      {/* Hero Entrance Layer */}
      <HeroSection onExploreClick={() => handleScrollToSection('scroll-showcase')} />

      {/* Pinned Vertical Product Showcase Panel Block */}
      <ScrollPinnedShowcase />

      {/* Grid Categories with Glassmorphism Panels */}
      <CategoryCards />

      {/* Parallax mask-clipped Split Reveal Frame */}
      <SplitReveal />

      {/* Horizontal Drifting Lifestyle Gallery */}
      <LifestyleGallery />

      {/* Certified bento quality specifications */}
      <FeaturesSection />

      {/* Closing Dynamic Call To Action with Billing Form */}
      <FooterCTA />
    </main>
  );
}
