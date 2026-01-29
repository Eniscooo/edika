import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { PageHero } from "@/components/sections/PageHero";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Target, Lightbulb } from "lucide-react";
import aboutHeroImage from "@/assets/david-geneugelijk-CXa6E3krENE-unsplash.jpg";
import { getAppStoreUrl } from "@/utils/appStore";

const values = [
  {
    icon: Users,
    title: "Family First",
    description: "Every decision we make centers on the wellbeing of families and their children's futures.",
  },
  {
    icon: Target,
    title: "Transparency",
    description: "No hidden fees, no surprises. What you see is what you pay.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We're constantly improving our platform to serve you better.",
  },
];

const AboutPage = () => {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Edike Africa's mission to make quality education accessible to every African child through flexible school fee financing."
        canonical="https://edike.africa/about"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
      <main>
        {/* Page Hero */}
        <PageHero
          title="About Edike Africa"
          description="We believe every child deserves continuous education, regardless of their family's financial situation."
          image={aboutHeroImage}
          imageAlt="About Edike Africa - Education for every child"
        />

        {/* About Section */}
        <About />

        {/* Our Values Section */}
        <section className="section-padding">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-8 text-center hover-lift"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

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
