import { useLocation, Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";

const NotFound = () => {
  const location = useLocation();

  // Log 404 errors in development only
  if (import.meta.env.DEV) {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }

  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist."
        noindex
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="flex min-h-[calc(100vh-200px)] items-center justify-center">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="mb-4 text-4xl font-bold text-foreground">404</h1>
            <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
            <Link to="/" className="text-primary underline hover:text-primary/90">
              Return to Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default NotFound;
