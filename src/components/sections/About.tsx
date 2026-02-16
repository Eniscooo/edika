import { motion } from "framer-motion";
import { Target, Heart, Eye, Cpu, Shield, EyeOff, Zap } from "lucide-react";

const values = [
  {
    icon: Zap,
    title: "Competence",
    description:
      "We bring skill, knowledge, and excellence to everything we do, ensuring every child's education is supported with the highest standards.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description:
      "We act with honesty and fairness, building trust with families, schools, and communities across Africa.",
  },
  {
    icon: Cpu,
    title: "Technology",
    description:
      "We leverage innovative digital solutions to streamline education financing and improve access for families and schools.",
  },
  {
    icon: Target,
    title: "Empowerment",
    description:
      "We equip parents, schools, and communities with the tools and opportunities to unlock every child's potential.",
  },
  {
    icon: EyeOff,
    title: "Confidentiality",
    description:
      "We protect every information and trust placed in us, safeguarding the privacy of every parent we serve.",
  },
];

export const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-tight mx-auto">
        {/* Main intro - About Edike */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/5 via-background to-accent/5 border border-border p-8 md:p-12 lg:p-16">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8">
                About Edike
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-8 leading-tight max-w-2xl">
                Removing financial barriers to quality education across Africa
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed text-base sm:text-lg max-w-3xl">
                <p>
                  Edike is a lending organization dedicated to enabling families to provide continuous schooling for their children. Through affordable loans and innovative digital tools, we make quality education accessible.
                </p>
                <p>
                  Birthed in Nigeria in January 2023, we expanded to Kenya, South Africa, and Rwanda. The company was later registered as a corporate entity in September 2025.
                </p>
                <p>
                  Our platform goes beyond traditional lending. We create practical, flexible solutions that ease financial pressure on parents while supporting schools with technology that improves efficiency and access. Through responsible financing and long-term partnerships, we contribute to sustainable development and improved educational outcomes across the communities we serve.
                </p>
                <div className="pt-4 border-t border-border">
                  <p className="text-foreground font-semibold text-lg">
                    At Edike, we are building a future where access to quality education is consistent, reliable, and within reach for every African family.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8"
          >
            <h3 className="text-xl font-display font-bold text-foreground mb-4 flex items-center gap-3">
              <Eye className="w-8 h-8 text-primary" />
              Our Vision
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              To foster the spread of quality education across Africa, empowering every child with the opportunity to learn.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card p-8"
          >
            <h3 className="text-xl font-display font-bold text-foreground mb-4 flex items-center gap-3">
              <Heart className="w-8 h-8 text-primary" />
              Our Mission
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              To promote education as the foundation of every thriving society by ensuring that every child has access to sustainable, uninterrupted learning opportunities.
            </p>
          </motion.div>
        </div>

        {/* Core Values (CITEC) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Our Core Values (CITEC)
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </motion.div>

        {/* Row 1: 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {values.slice(0, 3).map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-light flex items-center justify-center">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Row 2: 2 cards centered */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 max-w-2xl mx-auto">
          {values.slice(3, 5).map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (3 + index) * 0.1 }}
              className="glass-card p-6 flex-1 sm:max-w-sm"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-light flex items-center justify-center">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
