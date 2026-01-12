import { motion } from "framer-motion";
import { Target, Heart, Sparkles } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To remove financial barriers to education so that every African child can access quality schooling, regardless of their family's immediate financial situation.",
  },
  {
    icon: Heart,
    title: "Our Promise",
    description:
      "We treat every parent with dignity and respect. Your financial situation is temporary, but your child's education is forever. We're here to bridge that gap.",
  },
  {
    icon: Sparkles,
    title: "Our Vision",
    description:
      "A future where no child in Africa misses school because of unpaid fees. Where education is truly accessible to all, and parents can breathe easier.",
  },
];

export const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-tight mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-teal-light text-primary text-sm font-semibold mb-4">
              About Edike
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              We understand the <span className="text-primary">stress</span> you
              face
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Every term, millions of African parents face the same challenge:
                how to pay school fees while managing other financial
                responsibilities. The pressure is real. The worry keeps you up
                at night.
              </p>
              <p>
                Edike was born from this understanding. We've seen parents
                struggle, we've felt that stress ourselves, and we decided to
                build a solution that actually helps.
              </p>
              <p>
                Our platform isn't just about loans — it's about giving you
                breathing room. It's about ensuring your children's education
                never has to stop because of timing issues with money.
              </p>
              <p className="font-semibold text-foreground">
                We're building a future where every African child stays in
                school, and every parent can afford to breathe.
              </p>
            </div>
          </motion.div>

          {/* Right - Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="flex gap-5 p-6 rounded-2xl bg-card border border-border hover:border-primary/20 hover:shadow-medium transition-all duration-300"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-light flex items-center justify-center">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
