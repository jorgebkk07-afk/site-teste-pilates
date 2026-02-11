import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Modalities from "@/components/sections/Modalities";
import Structure from "@/components/sections/Structure";
import Testimonial from "@/components/sections/Testimonial";
import Investment from "@/components/sections/Investment";
import Footer from "@/components/sections/Footer";

const Index = () => {
  useScrollAnimation();

  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Modalities />
      <Structure />
      <Testimonial />
      <Investment />
      <Footer />
    </div>
  );
};

export default Index;
