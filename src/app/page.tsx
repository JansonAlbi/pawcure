import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Booking from "@/components/sections/Booking";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      {/* Sticky Top Navbar */}
      <Navbar />
      
      {/* Main Sections */}
      <main className="flex-grow">
        {/* Cinematic Hero Block */}
        <Hero />
        
        {/* Medical Specialties */}
        <Services />
        
        {/* About Brand Narrative */}
        <About />
        
        {/* Core Differences & Features Grid */}
        <WhyChooseUs />
        
        {/* SaaS Dashboard Appointment form */}
        <Booking />
        
        {/* Emotional Testimonials Carousel */}
        <Testimonials />
        
        {/* Visual Masonry Gallery */}
        <Gallery />
        
        {/* FAQ Accordion UI */}
        <FAQ />
        
        {/* Directions, maps and WhatsApp contact */}
        <Contact />
      </main>

      {/* Brand Footer */}
      <Footer />
    </div>
  );
}
