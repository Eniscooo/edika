import { motion } from "framer-motion";
import { Target, Heart, Eye, Shield, EyeOff, Zap } from "lucide-react";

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
    icon: Eye,
    title: "Transparency",
    description:
      "We prioritize clear and consistent communication to ensure parents and partners understand our processes, decisions, and commitments throughout our engagement.",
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
        {/* Main intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-light text-primary text-sm font-semibold mb-6">
            About Edike
          </span>
          <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
            <p>
              Edike is a lending organization dedicated to removing financial barriers to quality education in Africa. Through affordable loans and innovative digital tools, we enable families to provide continuous schooling for their children.
            </p>
            <p>
              Edike was birthed in Nigeria in January 2023 under its initial business structure, and subsequently expanded its footprint to Kenya, South Africa, and Rwanda. The company was later registered as a corporate entity in September 2025.
            </p>
            <p>
              Our platform goes beyond traditional lending. We create practical, flexible solutions that ease the financial pressure on parents while supporting schools with technology that improves efficiency and access. Through responsible financing and long-term partnerships, we contribute to sustainable development and improved educational outcomes across the communities we serve.
            </p>
            <p className="font-semibold text-foreground">
              At Edike, we are building a future where access to quality education is consistent, reliable, and within reach for every African family.
            </p>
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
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
      </div>
    </section>
  );
};
