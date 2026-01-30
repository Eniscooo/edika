import { motion } from "framer-motion";
import {
  Wallet,
  GraduationCap,
  Building2,
  Lock,
  Clock,
  HeartHandshake,
} from "lucide-react";

const features = [
  {
    icon: Wallet,
    title: "Flexible repayment that fits your income",
    description:
      "Choose a repayment plan that works with your paycheck. We adapt to your financial situation.",
    color: "bg-teal-light",
    iconColor: "text-primary",
  },
  {
    icon: GraduationCap,
    title: "Your child stays in school, no interruptions",
    description:
      "Once approved, we pay the school directly so your child's education continues uninterrupted.",
    color: "bg-warm-orange-light",
    iconColor: "text-accent",
  },
  {
    icon: Building2,
    title: "Payments go directly to the school",
    description:
      "We pay your school on your behalf. You'll never have to worry about funds being misused.",
    color: "bg-teal-light",
    iconColor: "text-primary",
  },
  {
    icon: Lock,
    title: "Secure, transparent, and parent-friendly",
    description:
      "Advanced encryption protocols protect your data. Clear terms with no hidden fees or surprises.",
    color: "bg-warm-orange-light",
    iconColor: "text-accent",
  },
  {
    icon: Clock,
    title: "Quick approval in under 24 hours",
    description:
      "No long waiting periods. Get approved quickly so you can focus on what matters most.",
    color: "bg-teal-light",
    iconColor: "text-primary",
  },
  {
    icon: HeartHandshake,
    title: "Built with African families in mind",
    description:
      "We understand the challenges you face. Edike is designed specifically for African parents.",
    color: "bg-warm-orange-light",
    iconColor: "text-accent",
  },
];

export const Features = () => {
  return (
    <section id="features" className="section-padding bg-background">
      <div className="container-tight mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-warm-orange-light text-accent text-sm font-semibold mb-4">
            Why Choose Edike
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Transformative Benefits, <span className="text-primary">Crafted for Excellence</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every feature is meticulously designed to elevate your experience, transforming the complexity of education financing into seamless simplicity. 
            Experience the freedom to invest in your child's future without compromise.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full bg-card rounded-2xl p-6 border border-border hover:border-primary/20 hover:shadow-large transition-all duration-300">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
