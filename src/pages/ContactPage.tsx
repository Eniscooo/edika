import { Navbar } from "@/components/layout/Navbar";
import { Contact } from "@/components/sections/Contact";
import { PageHero } from "@/components/sections/PageHero";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import contactHeroImage from "@/assets/david-geneugelijk-ycaYQ9qn2pE-unsplash.jpg";

const ContactPage = () => {
  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Edike Africa. We're here to help you through every step of your school fee financing journey."
        canonical="https://edike.africa/contact"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
      <main>
        {/* Page Hero */}
        <PageHero
          title="Contact Us"
          description="We're here to help you through every step of your journey. Reach out anytime."
          image={contactHeroImage}
          imageAlt="Contact Edike Africa - We're here to help"
        />

        {/* Contact Section */}
        <Contact />
      </main>
      <Footer />
      </div>
    </>
  );
};

export default ContactPage;
