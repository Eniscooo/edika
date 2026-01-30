import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustedPartners } from "@/components/sections/TrustedPartners";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Clock, School, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { getAppStoreUrl } from "@/utils/appStore";

const quickFeatures = [
  {
    icon: Shield,
    title: "Secure & Trusted",
    description: "Enterprise-grade security for your peace of mind",
  },
  {
    icon: Clock,
    title: "Instant Payment",
    description: "School fees paid within 24 hours",
  },
  {
    icon: School,
    title: "Direct to School",
    description: "Payments go directly to your school",
  },
  {
    icon: Heart,
    title: "Parent-Friendly",
    description: "Flexible plans that fit your budget",
  },
];

const HomePage = () => {
  return (
    <>
      <SEO
        title="Pay School Fees Instantly, Repay Comfortably"
        description="Edike helps African parents pay school fees instantly with flexible repayment plans. Keep your child in school while managing finances comfortably. Trusted by 3k+ families."
        canonical="https://edike.africa"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
      <main>
        <Hero />
        
        {/* Quick Features Overview */}
        <section className="section-padding bg-muted/30">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Why Parents Choose Edike
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Empowering thousands of families across Nigeria to unlock their children's educational potential. 
                Together with <a href="https://edikefoundation.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Edike Foundation</a>, 
                we're transforming lives through accessible education financing.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-6 text-center hover-lift"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center mt-12"
            >
              <Link to="/features">
                <Button variant="outline" size="lg" className="group">
                  Explore All Solutions
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Trusted Partners Section */}
        <TrustedPartners />

        {/* Quick CTA Section */}
        <section className="section-padding bg-gradient-to-br from-primary to-teal-700">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                Join thousands of parents who trust Edike to keep their children in school
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                  <a 
                    href={getAppStoreUrl()}
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    Get Started
                  </a>
                </Button>
                <Link to="/how-it-works">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    See How It Works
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

export default HomePage;
