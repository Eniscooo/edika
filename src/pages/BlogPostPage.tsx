import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { getBlogPost } from "@/data/blogPosts";

const renderContent = (content: string) => {
  return content
    .trim()
    .split(/\n\n+/)
    .map((block, i) => {
      const trimmed = block.trim();
      if (!trimmed) return null;
      if (trimmed.startsWith("## ")) {
        return (
          <h2
            key={i}
            className="text-xl sm:text-2xl font-bold text-foreground mt-8 mb-3 first:mt-0"
          >
            {trimmed.replace(/^##\s+/, "")}
          </h2>
        );
      }
      if (trimmed.startsWith("---")) return <hr key={i} className="my-8 border-border" />;
      return (
        <p key={i} className="text-muted-foreground leading-relaxed mb-4 text-justify">
          {trimmed}
        </p>
      );
    });
};

const BlogPostPage = () => {
  const { id } = useParams();
  const post = id ? getBlogPost(Number(id)) : undefined;

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="section-padding text-center">
          <h1 className="text-2xl font-bold mb-4">Post not found</h1>
          <Link to="/resources" className="text-primary hover:underline">
            Back to Resources
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const isComingSoon = post.id > 3 || ["case-study", "research", "guide"].includes(post.type ?? "blog");

  if (isComingSoon) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="section-padding">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center py-16">
            <h1 className="text-3xl font-bold text-foreground mb-4">Coming soon</h1>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              We're working on this content. Check back later or explore our articles in the meantime.
            </p>
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Resources
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const hasContent = !!post.content;

  return (
    <>
      <SEO
        title={`${post.title} | Edike Resources`}
        description={post.excerpt}
        canonical={`https://edike.africa/resources/${post.id}`}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <article className="section-padding">
            <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
              <Link
                to="/resources"
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Resources
              </Link>

              <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
                  {post.title}
                </h1>
                <div className="flex items-center gap-4 text-muted-foreground text-sm">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span>
                </div>
                <div className="mt-6 rounded-2xl overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 sm:h-80 object-cover"
                  />
                </div>
              </motion.header>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-10"
              >
                {hasContent ? (
                  <div className="space-y-4 text-muted-foreground leading-relaxed text-base sm:text-lg">
                    {renderContent(post.content!)}
                  </div>
                ) : (
                  <>
                    <p className="text-muted-foreground text-lg mb-6">{post.excerpt}</p>
                    <p className="text-muted-foreground">
                      This article is coming soon. Check back later or{" "}
                      <Link to="/resources" className="text-primary hover:underline">
                        browse other resources
                      </Link>
                      .
                    </p>
                  </>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-12 pt-8 border-t border-border"
              >
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to all resources
                </Link>
              </motion.div>
            </div>
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default BlogPostPage;
