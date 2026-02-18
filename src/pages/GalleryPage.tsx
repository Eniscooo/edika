import { useState, useEffect, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/sections/PageHero";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";

const eventGalleries = [
  {
    id: "childrens-day-2024",
    title: "Children's Day 2024",
    images: [
      { src: "/gallery/childrens-day-2024/IMG_20240603_084346_033.jpg", alt: "Children's Day 2024", title: "Children's Day 2024" },
      { src: "/gallery/childrens-day-2024/IMG_20240603_084346_093.jpg", alt: "Children's Day 2024", title: "Children's Day 2024" },
      { src: "/gallery/childrens-day-2024/IMG_20240603_084350_384.jpg", alt: "Children's Day 2024", title: "Children's Day 2024" },
      { src: "/gallery/childrens-day-2024/IMG_20240603_084351_035.jpg", alt: "Children's Day 2024", title: "Children's Day 2024" },
      { src: "/gallery/childrens-day-2024/IMG_20240603_084355_591.jpg", alt: "Children's Day 2024", title: "Children's Day 2024" },
      { src: "/gallery/childrens-day-2024/IMG_20240606_154647_564.jpg", alt: "Children's Day 2024", title: "Children's Day 2024" },
      { src: "/gallery/childrens-day-2024/IMG_20240606_154653_370.jpg", alt: "Children's Day 2024", title: "Children's Day 2024" },
      { src: "/gallery/childrens-day-2024/IMG_20240606_154653_566.jpg", alt: "Children's Day 2024", title: "Children's Day 2024" },
      { src: "/gallery/childrens-day-2024/IMG_20240606_154654_153.jpg", alt: "Children's Day 2024", title: "Children's Day 2024" },
    ],
  },
  {
    id: "childrens-day-2025",
    title: "Children's Day 2025",
    images: [
      { src: "/gallery/childrens-day-2025/IMG_4191.jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_4192.jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_4193.jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_4195.JPG", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_4198.jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_4217.JPG", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_4228 (1).jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_4228.jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_5321.jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_5324.jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_5328.jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_5337.jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_5338.jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_5407.jpg", alt: "Children's Day 2025", title: "Children's Day 2025" },
      { src: "/gallery/childrens-day-2025/IMG_5475.JPG", alt: "Children's Day 2025", title: "Children's Day 2025" },
    ],
  },
  {
    id: "gown-to-town-2025",
    title: "Gown to Town 2025",
    images: [
      { src: "/gallery/gown-to-town-2025/_J6A0023.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0032.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0040.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0043.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0062.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0067.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0070.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0157.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0192.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0198.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0200.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0205.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0266.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0286.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0344.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0408.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0448.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0455.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0457.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0501.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0515.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0521.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0535.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
      { src: "/gallery/gown-to-town-2025/_J6A0561.jpg", alt: "Gown to Town 2025", title: "Gown to Town 2025" },
    ],
  },
];

type GalleryImage = { src: string; alt: string; title?: string };

const GalleryPage = () => {
  const [lightboxImageIndex, setLightboxImageIndex] = useState<number | null>(null);
  const [activeEvent, setActiveEvent] = useState<string | "all">("all");

  // Get all images based on active filter
  const allImages = useMemo(() => {
    if (activeEvent === "all") {
      return eventGalleries.flatMap(event => event.images);
    }
    const event = eventGalleries.find(e => e.id === activeEvent);
    return event ? event.images : [];
  }, [activeEvent]);

  // Get current lightbox image
  const lightboxImage = lightboxImageIndex !== null ? allImages[lightboxImageIndex] : null;

  // Navigation functions
  const goToPrevious = () => {
    if (lightboxImageIndex === null) return;
    const newIndex = lightboxImageIndex === 0 ? allImages.length - 1 : lightboxImageIndex - 1;
    setLightboxImageIndex(newIndex);
  };

  const goToNext = () => {
    if (lightboxImageIndex === null) return;
    const newIndex = lightboxImageIndex === allImages.length - 1 ? 0 : lightboxImageIndex + 1;
    setLightboxImageIndex(newIndex);
  };

  // Handle image click - find index in filtered list
  const handleImageClick = (image: GalleryImage) => {
    const index = allImages.findIndex(img => img.src === image.src);
    setLightboxImageIndex(index >= 0 ? index : null);
  };

  // Close lightbox if filter changes and current index is out of bounds
  useEffect(() => {
    if (lightboxImageIndex !== null && lightboxImageIndex >= allImages.length) {
      setLightboxImageIndex(null);
    }
  }, [activeEvent, allImages.length, lightboxImageIndex]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxImageIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxImageIndex(null);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (lightboxImageIndex === 0) {
          setLightboxImageIndex(allImages.length - 1);
        } else {
          setLightboxImageIndex(lightboxImageIndex - 1);
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (lightboxImageIndex === allImages.length - 1) {
          setLightboxImageIndex(0);
        } else {
          setLightboxImageIndex(lightboxImageIndex + 1);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxImageIndex, allImages.length]);

  return (
    <>
      <SEO
        title="Gallery - Edike Events & Moments"
        description="Explore our gallery of events — Children's Day, Gown to Town, and more — capturing the impact we're making in education across Africa."
        canonical="https://edike.africa/gallery"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <PageHero
            title="Our Gallery"
            description="Moments from our events and community gatherings — Children's Day, Gown to Town, and more."
            image="/cdc-UqTrGSohyCs-unsplash.jpg"
            imageAlt="Edike Gallery - Events"
          />

          <section className="section-padding">
            <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8">
              {/* Event folder tabs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap justify-center gap-2 mb-12"
              >
                <button
                  onClick={() => setActiveEvent("all")}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeEvent === "all"
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  All Events
                </button>
                {eventGalleries.map((event) => (
                  <button
                    key={event.id}
                    onClick={() => setActiveEvent(event.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeEvent === event.id
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {event.title}
                  </button>
                ))}
              </motion.div>

              {/* Event sections (folder-style) */}
              <div className="space-y-16">
                {eventGalleries
                  .filter(
                    (event) =>
                      activeEvent === "all" || activeEvent === event.id
                  )
                  .map((event, sectionIndex) => (
                    <motion.section
                      key={event.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: sectionIndex * 0.1 }}
                    >
                      <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-8 pb-3 border-b border-border">
                        {event.title}
                      </h2>

                      {event.images.length > 0 ? (
                        <div className="relative">
                          <Carousel
                            opts={{ align: "start", loop: true }}
                            className="w-full"
                          >
                            <CarouselContent className="-ml-2 md:-ml-4">
                              {event.images.map((item, index) => (
                                <CarouselItem
                                  key={`${event.id}-${index}`}
                                  className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                                >
                                  <motion.article
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: index * 0.03 }}
                                    className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/30 hover:shadow-large transition-all duration-300 cursor-pointer h-full"
                                    onClick={() => handleImageClick(item)}
                                  >
                                    <div className="aspect-[4/3] overflow-hidden">
                                      <img
                                        src={item.src}
                                        alt={item.alt}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>
                                  </motion.article>
                                </CarouselItem>
                              ))}
                            </CarouselContent>
                            <CarouselPrevious className="-left-2 md:-left-12" />
                            <CarouselNext className="-right-2 md:-right-12" />
                          </Carousel>
                        </div>
                      ) : (
                        <p className="text-muted-foreground py-12 text-center bg-muted/30 rounded-2xl">
                          Photos coming soon
                        </p>
                      )}
                    </motion.section>
                  ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && lightboxImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-foreground/95 flex items-center justify-center p-4"
            onClick={() => setLightboxImageIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxImageIndex(null);
              }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/20 flex items-center justify-center text-background hover:bg-background/30 transition-colors z-10"
              aria-label="Close"
            >
              <X size={24} />
            </button>

            {/* Previous Button */}
            {allImages.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrevious();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/20 flex items-center justify-center text-background hover:bg-background/30 transition-colors z-10"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {/* Next Button */}
            {allImages.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/20 flex items-center justify-center text-background hover:bg-background/30 transition-colors z-10"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            )}

            {/* Image Counter */}
            {allImages.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-background/20 text-background text-sm font-medium z-10">
                {lightboxImageIndex + 1} / {allImages.length}
              </div>
            )}

            {/* Image */}
            <motion.div
              key={lightboxImage.src}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="w-full h-auto rounded-xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GalleryPage;
