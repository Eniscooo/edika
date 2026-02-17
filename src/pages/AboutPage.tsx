import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { PageHero } from "@/components/sections/PageHero";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import aboutHeroImage from "@/assets/david-geneugelijk-CXa6E3krENE-unsplash.jpg";
import { getAppStoreUrl } from "@/utils/appStore";

const AboutPage = () => {
  return (
    <>
      <SEO
        title="About Us"
        description="Edike is a lending organization dedicated to removing financial barriers to quality education in Africa. Learn about our vision, mission, and core values."
        canonical="https://edike.africa/about"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
      <main>
        {/* Page Hero */}
        <PageHero
          title="Who We Are"
          description="A lending organization dedicated to removing financial barriers to quality education in Africa."
          image={aboutHeroImage}
          imageAlt="About Edike - Education for every African child"
        />

        {/* About Section */}
        <About />

        {/* Join Us CTA */}
        <section className="section-padding bg-muted/30">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-12 max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Join the Edike Family
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Be part of a community that's transforming education financing in Africa.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <a 
                    href={getAppStoreUrl()} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Get Started
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                  </Button>
                <Link to="/contact">
                  <Button variant="outline" size="lg">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      </div>
    </>
  );
};

export default AboutPage;
