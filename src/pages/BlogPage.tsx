import { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/sections/PageHero";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Clock, ArrowRight, FileText, GraduationCap, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import blogHeroImage from "@/assets/vitaly-gariev-Hrnx1dLzero-unsplash.jpg";
import { blogPosts } from "@/data/blogPosts";

type FilterType = "all" | "blog" | "case-study" | "research" | "guide";

const filters: { id: FilterType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "blog", label: "Articles" },
  { id: "case-study", label: "Case Studies" },
  { id: "research", label: "Research" },
  { id: "guide", label: "Guides" },
];

const BlogPage = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const filteredPosts = useMemo(() => {
    if (activeFilter === "all") return blogPosts;
    return blogPosts.filter((post) => post.type === activeFilter);
  }, [activeFilter]);

  const showComingSoon = activeFilter === "all" || ["case-study", "research", "guide"].includes(activeFilter);

  return (
    <>
      <SEO
        title="Resources - Education Financing, Case Studies & Research"
        description="Explore our comprehensive resources on education financing, case studies, research insights, and practical guides for African families navigating school fee challenges."
        canonical="https://edike.africa/resources"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          {/* Page Hero */}
          <PageHero
            title="Resources"
            description="Discover insights, case studies, and research on education financing, financial planning, and how we're transforming education access across Africa. Everything you need to make informed decisions about your child's education."
            image={blogHeroImage}
            imageAlt="Edike Resources - Education Financing, Case Studies & Research"
          />

          {/* Resources Section */}
          <section className="section-padding">
            <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8">
              {/* Filter Tabs */}
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeFilter === filter.id
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Blog posts - only show if they have content (id <= 3) and type matches */}
                {filteredPosts
                  .filter((post) => post.id <= 3 && (post.type === "blog" || !post.type))
                  .map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <Link to={`/resources/${post.id}`} className="block">
                      <div className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                        {/* Image */}
                        <div className="relative h-48 overflow-hidden">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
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

                {/* Coming soon placeholders */}
                {showComingSoon &&
                  (activeFilter === "all"
                    ? [
                        { key: "cs", Icon: TrendingUp, label: "Case Studies" },
                        { key: "rs", Icon: GraduationCap, label: "Research" },
                        { key: "gd", Icon: FileText, label: "Guides" },
                      ]
                    : activeFilter === "case-study"
                      ? Array(3)
                          .fill(null)
                          .map((_, i) => ({ key: `cs-${i}`, Icon: TrendingUp, label: "Case Studies" }))
                      : activeFilter === "research"
                        ? Array(3)
                            .fill(null)
                            .map((_, i) => ({ key: `rs-${i}`, Icon: GraduationCap, label: "Research" }))
                        : Array(3)
                            .fill(null)
                            .map((_, i) => ({ key: `gd-${i}`, Icon: FileText, label: "Guides" }))
                  ).map(({ key, Icon, label }) => (
                    <div
                      key={key}
                      className="bg-card rounded-2xl overflow-hidden border border-border border-dashed h-full min-h-[280px] flex flex-col items-center justify-center p-8"
                    >
                      <Icon className="w-12 h-12 text-muted-foreground/50 mb-4" />
                      <p className="text-muted-foreground font-medium">{label}</p>
                      <p className="text-muted-foreground/70 text-sm mt-1">Coming soon</p>
                    </div>
                  ))}
              </div>

              {/* Newsletter CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mt-16 bg-gradient-to-br from-primary to-teal-700 rounded-2xl p-8 md:p-12 text-center text-white"
              >
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                  Stay Updated
                </h3>
                {newsletterSubscribed ? (
                  <p className="text-white text-lg font-medium">
                    Thank you for subscribing! We&apos;ll keep you updated with our latest resources and insights.
                  </p>
                ) : (
                  <>
                    <p className="text-white/80 mb-6 max-w-2xl mx-auto">
                      Subscribe to our newsletter to get the latest resources, case studies, research insights, and updates about education financing and access across Africa.
                    </p>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setNewsletterSubscribed(true);
                      }}
                      className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto"
                    >
                      <input
                        type="email"
                        placeholder="Enter your email"
                        required
                        className="flex-1 px-4 py-3 rounded-lg text-foreground border-0 focus:outline-none focus:ring-2 focus:ring-white"
                      />
                      <button
                        type="submit"
                        className="px-6 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-white/90 transition-colors whitespace-nowrap"
                      >
                        Subscribe
                      </button>
                    </form>
                  </>
                )}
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

