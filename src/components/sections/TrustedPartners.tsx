import { motion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import creditRegistryLogo from "@/assets/credit-registry-logo.png";
import dojahLogo from "@/assets/dojah.logo.svg";
import paystackLogo from "@/assets/Paystack-logo.png";
import tremiLogo from "@/assets/tremi-logo.svg";
import img7525 from "@/assets/IMG_7525.jpg";
import competenceLogo from "@/assets/Competence-Logo.jpg";

const partners = [
  { 
    name: "Credit Registry", 
    logo: creditRegistryLogo, 
    url: "https://www.crc-credit.com/",
    colored: false 
  },
  { 
    name: "Dojah", 
    logo: dojahLogo, 
    url: "https://dojah.io/",
    colored: false 
  },
  { 
    name: "Paystack", 
    logo: paystackLogo, 
    url: "https://paystack.com/",
    colored: false 
  },
  { 
    name: "Termii", 
    logo: tremiLogo, 
    url: "https://termii.com/",
    colored: false 
  },
  { 
    name: "Badij Technologies", 
    logo: img7525, 
    url: "https://badijtech.com.ng/",
    colored: true 
  },
  { 
    name: "Competence Asset Management", 
    logo: competenceLogo, 
    url: "https://competenceassetmanagers.com/",
    colored: false 
  },
];

export const TrustedPartners = () => {
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api) {
      return;
    }

    const interval = setInterval(() => {
      api.scrollNext();
    }, 3000);

    return () => clearInterval(interval);
  }, [api]);

  return (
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
            Trusted Partners
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We work with leading institutions to provide you with the best service
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {partners.map((partner, index) => (
                <CarouselItem
                  key={index}
                  className="pl-2 md:pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
                >
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="flex items-center justify-center h-24 p-4 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-medium transition-all duration-300 overflow-hidden">
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className={`object-contain transition-all duration-300 ${
                          partner.name === "Badij Technologies" 
                            ? "h-20 w-auto scale-[2.5]" 
                            : "max-h-16 max-w-full"
                        }`}
                      />
                    </div>
                  </a>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

