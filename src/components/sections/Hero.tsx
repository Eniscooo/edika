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
  { icon: Shield, label: "Bank-level security" },
  { icon: Clock, label: "Instant payments" },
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

      <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-light border border-primary/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-primary">
                Trusted by 3k+ African families
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              School fees shouldn't be a{" "}
              <span className="text-primary">hassle</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Pay school fees instantly and repay comfortably over time. Keep
              your child in school while managing your finances with ease.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
            >
              <Button 
                variant="hero" 
                size="lg" 
                className="group"
                asChild
              >
                <a 
                  href={getAppStoreUrl()}
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                Get Started
                <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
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
              className="flex flex-wrap gap-6 justify-center lg:justify-start"
            >
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 text-muted-foreground">
                  <badge.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">{badge.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image with Small Mockup Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Hero Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={heroFamily}
                  alt="Happy African mother and daughter celebrating education"
                  className="w-full h-auto object-cover scale-110"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>

              {/* Small Mockup Carousel - Positioned on the side */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                className="absolute top-4 -right-8 sm:top-6 sm:-right-10 md:-right-12 w-24 sm:w-32 md:w-40 lg:w-44 z-20 opacity-90"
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
                className="absolute -bottom-4 left-4 sm:-bottom-6 sm:-left-6 bg-card rounded-2xl shadow-xl p-4 sm:p-5 border border-border z-10"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xl sm:text-2xl font-bold text-foreground">₦500M+</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">Fees paid for families</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Reviews Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-card rounded-2xl shadow-xl p-3 sm:p-4 border border-border z-10"
              >
                <div className="flex gap-0.5 sm:gap-1 mb-1 sm:mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent text-base sm:text-lg">★</span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm font-medium text-foreground">4.9/5 from parents</p>
              </motion.div>
            </div>
          </motion.div>
      </div>

        {/* Stats Section at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="mt-12 lg:mt-16"
        >
          <Stats />
        </motion.div>
      </div>
    </section>
  );
};
