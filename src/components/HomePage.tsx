import { HeroSection } from './HeroSection';
import { CategoriesSection } from './CategoriesSection';
import { FeaturedProducts } from './FeaturedProducts';
import { AboutSection } from './AboutSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProducts />
      <AboutSection />
    </>
  );
}
