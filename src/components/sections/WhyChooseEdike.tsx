import { motion } from "framer-motion";
import {
  Clock,
  CreditCard,
  Eye,
  Lock,
  EyeOff,
  Heart,
} from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Quick approvals",
    description:
      "Apply in minutes and get decisions quickly, so school plans stay on track.",
    color: "bg-teal-light",
    iconColor: "text-primary",
  },
  {
    icon: CreditCard,
    title: "Payments",
    description:
      "Payments are made to your child's school directly, so you never have to worry about misuse of funds.",
    color: "bg-warm-orange-light",
    iconColor: "text-accent",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "We provide clear pricing, no hidden charges and full visibility on all repayments.",
    color: "bg-teal-light",
    iconColor: "text-primary",
  },
  {
    icon: Lock,
    title: "Security",
    description:
      "We hold strict security and privacy protocols to safeguard your data and payments.",
    color: "bg-warm-orange-light",
    iconColor: "text-accent",
  },
  {
    icon: EyeOff,
    title: "Confidentiality",
    description:
      "We protect all information and trust placed in us, safeguarding the privacy of every parent we serve.",
    color: "bg-teal-light",
    iconColor: "text-primary",
  },
  {
    icon: Heart,
    title: "Empowerment",
    description:
      "A fraction of each transaction contributes directly to the Edike Foundation, empowering children through education.",
    color: "bg-warm-orange-light",
    iconColor: "text-accent",
  },
];

export const WhyChooseEdike = () => {
  return (
    <section id="why-choose-edike" className="section-padding bg-background">
      <div className="container-tight mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-primary">Birthed for Excellence</span>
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
              key={feature.title}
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
