import Navbar from "@/components/layout/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import Programs from "@/components/Programs/Programs";
import WhyChoose from "@/components/WhyChoose/WhyChoose";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import Testimonials from "@/components/Testimonials/Testimonials";
import FAQ from "@/components/FAQ/FAQ";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <main>
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <section id="home">
        <Hero />
      </section>

      {/* Programs */}
      <section id="programs">
        <Programs />
      </section>

      {/* Why Choose */}
      <section id="about">
        <WhyChoose />
      </section>

      {/* How It Works */}
      <section id="how-it-works">
        <HowItWorks />
      </section>

      {/* Testimonials */}
      <section id="reviews">
        <Testimonials />
      </section>

      {/* FAQ */}
      <section id="faq">
        <FAQ />
      </section>

      {/* Contact */}
      <section id="contact">
        <Contact />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}