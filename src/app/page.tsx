import AnimationLayout from "@/components/layouts/AnimationLayout";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import Footer from "@/components/sections/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ProjectSection from "@/components/sections/ProjectSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import { Toaster } from "react-hot-toast";

export default function Home() {
  return (
    <>
      <AnimationLayout>
        <HeroSection />
        <AboutSection />
        <ProjectSection />
        <ExperienceSection />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
        <Toaster />
      </AnimationLayout>
    </>
  );
}
