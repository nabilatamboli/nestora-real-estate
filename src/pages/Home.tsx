import Navbar from "../components/Navbar"
import Hero from "../components/Hero";
import FeaturedProperties from "../components/FeaturedProperties";
import Locations from "../components/Locations";
import WhyChoose from "../components/Whychoose";
import FeaturedProperty from "../components/FeaturedProperty";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Cta from "../components/Cta";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
        <FeaturedProperties />
        <Locations />
        <WhyChoose />
        <FeaturedProperty />
        <Testimonials />
        <Contact />
        <Cta />
      <Footer />

    </div>
  )
}