import { Navbar } from "@/components/layout/Navbar";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const requirements = [
  "Be a Nigerian resident",
  "Have a valid government-issued ID",
  "Have a child enrolled in a registered school",
  "Provide proof of income or employment",
  "Have a valid bank account",
];

const HowItWorksPage = () => {
  return (
    <>
      <SEO
        title="How It Works"
        description="Getting started with Edike is simple. Follow these easy steps to pay your child's school fees today with flexible repayment options."
        canonical="https://edike.africa/how-it-works"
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
                How Edike Works
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Getting started with Edike is simple. Follow these easy steps to pay your child's school fees today.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main How It Works Section */}
        <HowItWorks />

        {/* Requirements Section */}
        <section className="section-padding bg-muted/30">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                  What You'll Need
                </h2>
                <p className="text-muted-foreground mb-8">
                  To apply for school fee financing with Edike, make sure you have the following ready:
                </p>
                <ul className="space-y-4">
                  {requirements.map((req, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{req}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass-card p-8"
              >
                <h3 className="text-2xl font-display font-bold text-foreground mb-4">
                  Ready to Apply?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Start your application today and get your child's school fees paid within 24 hours.
                </p>
                <div className="space-y-4">
                  <Button className="w-full" size="lg">
                    Get Started
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                  <Link to="/contact" className="block">
                    <Button variant="outline" className="w-full" size="lg">
                      Talk to Our Team
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      </div>
    </>
  );
};

export default HowItWorksPage;
