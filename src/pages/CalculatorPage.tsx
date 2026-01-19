import { Navbar } from "@/components/layout/Navbar";
import { RepaymentCalculator } from "@/components/sections/RepaymentCalculator";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What's the interest rate?",
    answer: "We charge a flat 5% service fee on all financing. No hidden charges.",
  },
  {
    question: "How long can I repay?",
    answer: "Choose from 3, 6, 9, or 12-month repayment plans based on your budget.",
  },
  {
    question: "What if I miss a payment?",
    answer: "We'll work with you to find a solution. Communication is key - just reach out to us.",
  },
  {
    question: "Can I pay off early?",
    answer: "Yes! You can pay off your balance early with no additional fees.",
  },
];

const CalculatorPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="section-padding bg-muted/30">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                Repayment Calculator
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                See exactly what you'll pay each month. No surprises, no hidden fees.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Calculator Section */}
        <RepaymentCalculator />

        {/* FAQ Section */}
        <section className="section-padding bg-muted/30">
          <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                <HelpCircle className="w-7 h-7 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Common Questions
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-6"
                >
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center mt-12"
            >
              <Link to="/contact">
                <Button variant="outline" size="lg" className="group">
                  Have More Questions? Contact Us
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CalculatorPage;
