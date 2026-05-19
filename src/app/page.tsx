import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import MenuSection from "@/components/MenuSection";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";
import OrderCTA from "@/components/OrderCTA";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedProducts />
        <MenuSection />
        <Story />
        <Testimonials />
        <OrderCTA />
        <Location />
      </main>
      <Footer />
    </>
  );
}
