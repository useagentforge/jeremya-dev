import { HeroSection } from "@/features/hero";
import { ServicesSection } from "@/features/services";
import { PortfolioSection } from "@/features/portfolio";
import { TestimonialsSection } from "@/features/testimonials";
import { ContactSection } from "@/features/contact";

export const HomePage = () => {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
};
