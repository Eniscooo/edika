import { Navbar } from "@/components/layout/Navbar";
import { Features } from "@/components/sections/Features";
import { Testimonials } from "@/components/sections/Testimonials";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const FeaturesPage = () => {
  return (
    <>
      <SEO
        title="Features & Benefits"
        description="Discover why thousands of parents trust Edike for their children's education financing. Flexible plans, instant payments, and peace of mind."
        canonical="https://edike.africa/features"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="section-padding bg-muted/30">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                Features & Benefits
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover why thousands of parents trust Edike for their children's education financing.
              </p>
            </motion.div>
          </div>
        </section>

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
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                  Get Started Today
                  <ArrowRight className="ml-2 w-4 h-4" />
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
