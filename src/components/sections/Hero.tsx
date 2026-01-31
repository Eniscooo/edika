import { motion } from "framer-motion";
import { ArrowRight, Shield, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Stats } from "@/components/sections/Stats";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroFamily from "@/assets/hero-family.jpg";
import { getAppStoreUrl } from "@/utils/appStore";

const trustBadges = [
  { icon: Shield, label: "Enterprise-grade security" },
  { icon: Clock, label: "Lightning-fast payments" },
  { icon: CheckCircle, label: "500+ schools" },
];

const mockups = [
  "/MOCK-UPS/Edike MockUp.svg",
  "/MOCK-UPS/Edike MockUp (1).svg",
  "/MOCK-UPS/Edike MockUp (2).svg",
  "/MOCK-UPS/Edike MockUp (3).svg",
  "/MOCK-UPS/Edike MockUp (4).svg",
  "/MOCK-UPS/Edike MockUp (5).svg",
];

export const Hero = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [appStoreUrl, setAppStoreUrl] = useState<string>("https://apps.apple.com/ng/app/edike/id6463662009");

  useEffect(() => {
    // Set app store URL on client side
    setAppStoreUrl(getAppStoreUrl());
  }, []);

  useEffect(() => {
    if (!api) {
      return;
    }

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [api]);
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-warm-gradient">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-12 sm:pb-16">
        {/* Badge - Above image on mobile, inside text on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:hidden flex justify-center mb-4 sm:mb-6"
        >
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-teal-light border border-primary/20">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs sm:text-sm font-medium text-primary">
              Trusted by 3k+ African families
            </span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Right Content - Hero Image with Small Mockup Carousel (First on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative">
              {/* Main Hero Image */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={heroFamily}
                  alt="Happy African mother and daughter celebrating education"
                  className="w-full h-auto object-cover scale-105"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>

              {/* Small Mockup Carousel - Positioned on the side */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 md:top-6 md:right-6 w-28 sm:w-24 md:w-32 lg:w-40 z-20"
              >
                <Carousel
                  setApi={setApi}
                  opts={{
                    align: "center",
                    loop: true,
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {mockups.map((mockup, index) => (
                      <CarouselItem key={index} className="basis-full">
                        <div className="relative overflow-hidden">
                          <img
                            src={mockup}
                            alt={`Edike App Mockup ${index + 1}`}
                            className="w-full h-auto object-contain"
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </motion.div>

              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-2 left-2 sm:-bottom-4 sm:left-4 md:-bottom-6 md:-left-6 bg-card rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-4 md:p-5 border border-border z-10"
              >
                <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-foreground">₦500M+</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">Fees paid for families</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Reviews Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="absolute top-2 left-2 sm:top-4 sm:left-4 md:top-6 md:left-6 bg-card rounded-xl sm:rounded-2xl shadow-xl p-2 sm:p-3 md:p-4 border border-border z-10"
              >
                <div className="flex gap-0.5 sm:gap-1 mb-1 sm:mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent text-xs sm:text-sm md:text-base lg:text-lg">★</span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm font-medium text-foreground">4.9/5 from parents</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Left Content (Second on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 text-center lg:text-left mt-6 lg:mt-0 relative z-10"
          >
            {/* Badge - Hidden on mobile, shown on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="hidden lg:inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-teal-light border border-primary/20 mb-4 sm:mb-6"
            >
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs sm:text-sm font-medium text-primary">
                Trusted by 3k+ African families
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6"
            >
              School fees shouldn't be a{" "}
              <span className="text-primary">hassle</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0 px-2 sm:px-0"
            >
              Pay school fees instantly and repay comfortably over time. Keep
              your child in school while managing your finances with ease.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-6 sm:mb-10 relative z-20"
            >
              <Button 
                variant="hero" 
                size="lg" 
                className="group pointer-events-auto"
                asChild
              >
                <a 
                  href={appStoreUrl || "https://apps.apple.com/ng/app/edike/id6463662009"}
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    // Fallback if href is not set
                    if (!appStoreUrl) {
                      e.preventDefault();
                      const url = getAppStoreUrl();
                      window.open(url, "_blank", "noopener,noreferrer");
                    }
                  }}
                >
                Get Started
                <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="pointer-events-auto"
                asChild
              >
                <Link to="/how-it-works">
                  See How It Works
                </Link>
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 sm:gap-6 justify-center lg:justify-start"
            >
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground">
                  <badge.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span className="text-xs sm:text-sm font-medium">{badge.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="mt-8 sm:mt-12 lg:mt-16"
        >
          <Stats />
        </motion.div>
      </div>
    </section>
  );
};
