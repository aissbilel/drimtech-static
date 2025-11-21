import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { ServicesSection } from "@/components/sections/services";
import { GalleryPreview } from "@/components/sections/gallery-preview";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { FAQPreview } from "@/components/sections/faq-preview";
import { ContactSection } from "@/components/sections/contact";
import { CTASection } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <GalleryPreview />
      <TestimonialsSection />
      <FAQPreview />
      <ContactSection />
      <CTASection />
    </>
  );
}
