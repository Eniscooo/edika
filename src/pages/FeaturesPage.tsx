import { Navbar } from "@/components/layout/Navbar";
import { Features } from "@/components/sections/Features";
import { Testimonials } from "@/components/sections/Testimonials";
import { PageHero } from "@/components/sections/PageHero";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import featuresHeroImage from "@/assets/iwaria-inc-KqERg6JywDk-unsplash.jpg";
import { getAppStoreUrl } from "@/utils/appStore";

const FeaturesPage = () => {
  return (
    <>
      <SEO
        title="Why Choose Edike"
        description="Discover why thousands of parents trust Edike for their children's education financing. Flexible plans, lightning-fast payments, and peace of mind."
        canonical="https://edike.africa/features"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
      <main>
        {/* Page Hero */}
        <PageHero
          title={
            <>
              <span className="text-2xl sm:text-3xl lg:text-4xl block mb-2">Why Choose</span>
              <span className="text-primary">Edike</span>
            </>
          }
          description="Discover why thousands of parents trust Edike for their children's education financing."
          image={featuresHeroImage}
          imageAlt="Why Choose Edike"
        />

        {/* Features Section */}
        <Features />

        {/* Testimonials Section */}
        <Testimonials />

        {/* CTA Section */}
        <section className="section-padding bg-gradient-to-br from-primary to-teal-700">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Experience the Edike Difference
              </h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                Join thousands of satisfied parents who have found a better way to manage school fees.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                  <a 
                    href={getAppStoreUrl()} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Get Started Today
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    Talk to Us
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

export default FeaturesPage;
