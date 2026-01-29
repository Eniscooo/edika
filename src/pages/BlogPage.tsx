import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/sections/PageHero";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import blogHeroImage from "@/assets/vitaly-gariev-Hrnx1dLzero-unsplash.jpg";

const blogPosts = [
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
  },
  {
    id: 4,
    title: "Budgeting for Your Child's Education: A Complete Guide",
    excerpt: "Practical budgeting tips and strategies to help you plan and save for your child's educational expenses throughout their academic journey.",
    date: "December 28, 2023",
    readTime: "8 min read",
    category: "Financial Planning",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop"
  },
  {
    id: 5,
    title: "The Importance of Continuous Education for Children",
    excerpt: "Why uninterrupted education matters for your child's development and how Edike helps ensure continuity even during financial challenges.",
    date: "December 20, 2023",
    readTime: "5 min read",
    category: "Education",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop"
  },
  {
    id: 6,
    title: "Success Stories: How Edike Helped These Families",
    excerpt: "Read inspiring stories from parents who used Edike to keep their children in school and achieve their educational goals.",
    date: "December 15, 2023",
    readTime: "6 min read",
    category: "Success Stories",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
  }
];

const BlogPage = () => {
  return (
    <>
      <SEO
        title="Blog - Education Financing Insights"
        description="Read articles, tips, and insights about education financing, financial planning, and how Edike is transforming education access in Africa."
        canonical="https://edike.africa/blog"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          {/* Page Hero */}
          <PageHero
            title="Our Blog"
            description="Insights, tips, and stories about education financing and making quality education accessible to every child."
            image={blogHeroImage}
            imageAlt="Edike Blog - Education Financing Insights"
          />

          {/* Blog Posts Section */}
          <section className="section-padding">
            <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post, index) => (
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

                          {/* Read More */}
                          <div className="mt-4 flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                            Read More
                            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>

              {/* Newsletter CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mt-16 bg-gradient-to-br from-primary to-teal-700 rounded-2xl p-8 md:p-12 text-center text-white"
              >
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                  Stay Updated
                </h3>
                <p className="text-white/80 mb-6 max-w-2xl mx-auto">
                  Subscribe to our newsletter to get the latest tips, insights, and updates about education financing.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-lg text-foreground border-0 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <button className="px-6 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-colors whitespace-nowrap">
                    Subscribe
                  </button>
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

export default BlogPage;

