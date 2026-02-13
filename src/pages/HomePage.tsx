import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustedPartners } from "@/components/sections/TrustedPartners";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Clock, School, Heart, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { getAppStoreUrl } from "@/utils/appStore";

const quickFeatures = [
  {
    icon: Shield,
    title: "Secure & Trusted",
    description: "Enterprise-grade security for your data safety",
  },
  {
    icon: Clock,
    title: "Instant Payment",
    description: "School fees paid within 24 hours",
  },
  {
    icon: School,
    title: "Direct to School",
    description: "Payments go directly to the school",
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
                Empowering thousands of families across Africa to unlock their children's educational dreams. 
                Together with <a href="https://edikefoundation.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Edike Foundation</a>, 
                we're transforming lives through accessible and sustainable solutions.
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
              <Link to="/why-choose-edike">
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

        {/* Blog Section */}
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
                Latest from Our Blog
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Insights, tips, and stories about education financing
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {[
                {
                  id: 1,
                  title: "5 Tips for Managing School Fees in Nigeria",
                  excerpt: "Learn practical strategies to manage school fees effectively and ensure your child's education continues uninterrupted.",
                  date: "January 15, 2024",
                  readTime: "5 min read",
                  category: "Financial Planning",
                  image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop"
                },
                {
                  id: 2,
                  title: "Understanding Education Financing: A Parent's Guide",
                  excerpt: "Everything you need to know about education financing options available to Nigerian parents and how to choose the right one.",
                  date: "January 10, 2024",
                  readTime: "7 min read",
                  category: "Education",
                  image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
                },
                {
                  id: 3,
                  title: "How Edike is Transforming Education Access in Africa",
                  excerpt: "Discover how Edike is making quality education accessible to thousands of African families through innovative financing solutions.",
                  date: "January 5, 2024",
                  readTime: "6 min read",
                  category: "Company News",
                  image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop"
                }
              ].map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <Link to={`/blog/${post.id}`} className="block">
                    <div className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                            {post.category}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground mb-4 flex-1 line-clamp-3">
                          {post.excerpt}
                        </p>

                        {/* Meta */}
                        <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 border-t border-border">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            <span>{post.date}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <Link to="/blog">
                <Button variant="outline" size="lg" className="group">
                  View All Blog Posts
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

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
