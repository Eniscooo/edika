import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { PageHero } from "@/components/sections/PageHero";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Target, Lightbulb, Award, TrendingUp, Calendar, MapPin, Download } from "lucide-react";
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

        {/* Historical Background & Achievements */}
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
                Historical Background & Achievements
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our journey of growth and impact across Africa
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card p-8"
              >
                <h3 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-3">
                  <Award className="w-8 h-8 text-primary" />
                  Our Achievements
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span className="text-muted-foreground">Benefited over <strong className="text-foreground">400 students</strong> since 2023</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span className="text-muted-foreground">Over <strong className="text-foreground">₦200M disbursed</strong> in education financing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span className="text-muted-foreground">Students across <strong className="text-foreground">over 100 schools</strong> impacted</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span className="text-muted-foreground">Over <strong className="text-foreground">100 parents</strong> empowered with tuition financing</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="glass-card p-8"
              >
                <h3 className="text-2xl font-display font-bold text-foreground mb-6 flex items-center gap-3">
                  <MapPin className="w-8 h-8 text-primary" />
                  Our Presence
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span className="text-muted-foreground">Commenced operations in <strong className="text-foreground">Nigeria, January 2023</strong></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span className="text-muted-foreground">Registered in <strong className="text-foreground">Kenya and South Africa</strong></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span className="text-muted-foreground">Expanded to <strong className="text-foreground">Rwanda</strong></span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-1">•</span>
                    <span className="text-muted-foreground">Tuition financing paid into <strong className="text-foreground">over 98 schools</strong> across Africa</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Growth Timeline */}
        <section className="section-padding bg-background">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Our Growth Timeline
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Key milestones in our journey to transform education financing
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  period: "January 2023",
                  title: "Product Launch",
                  description: "Launched in Nigeria with N4.6M in school fees paid for the term",
                  icon: Calendar,
                },
                {
                  period: "April 2023",
                  title: "Regional Expansion",
                  description: "Incorporated in Kenya and South Africa. N17M in school fees paid (240% growth)",
                  icon: MapPin,
                },
                {
                  period: "August 2023",
                  title: "Mobile App Launch",
                  description: "Developed and launched our mobile app. School fees paid in Kenya",
                  icon: Download,
                },
                {
                  period: "September 2023",
                  title: "Rapid Growth",
                  description: "N34M in school fees paid for 1st term 23/24 session. Over 200 users registered. ~N54M disbursed in 2023",
                  icon: TrendingUp,
                },
                {
                  period: "September 2024",
                  title: "Continuing Impact",
                  description: "~N124M in school fees paid in 2024. 1,000 app downloads on Android and iOS stores. Incorporated in Rwanda",
                  icon: Award,
                },
              ].map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <milestone.icon className="w-6 h-6 text-primary" />
                    </div>
                    {index < 4 && (
                      <div className="w-0.5 h-full bg-border ml-6 mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {milestone.period}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Objectives */}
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
                Our Product Objectives
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The goals that drive our mission forward
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Provide credit to parents to ease burden of tuition and other related expenses.",
                "Be the partner of choice for organizations funding education for underserved children across Africa, connecting resources to those in need.",
                "Provide financing and technology solutions that enable schools significantly improve their operations and efficiency.",
                "Complement government efforts in entrenching education and support educational relief programs.",
              ].map((objective, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-6 flex gap-4"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {objective}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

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
