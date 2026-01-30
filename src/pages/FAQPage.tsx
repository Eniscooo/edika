import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/sections/PageHero";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import faqHeroImage from "@/assets/vitaly-gariev-5jeHKPNLdLY-unsplash.jpg";

const faqs = [
  {
    category: "Getting Started",
    questions: [
      {
        question: "How do I apply for school fee financing?",
        answer: "Applying is simple! Download the Edike app, create an account, complete your profile, add your student(s) as beneficiaries, and upload your school fees invoice. After a quick review, payment is received in minutes."
      },
      {
        question: "What documents do I need to apply?",
        answer: "You'll need a valid government-issued ID, proof of income or employment, your child's school fees invoice, and a valid bank account. All documents can be uploaded directly through the app."
      },
      {
        question: "How long does the application process take?",
        answer: "The application process is quick and straightforward. Once you submit all required documents, our team reviews your application. If approved, payment is typically made within 24 hours."
      },
      {
        question: "Who is eligible for Edike financing?",
        answer: "To be eligible, you must be a Nigerian resident, have a valid government-issued ID, have a child enrolled in a registered school, provide proof of income or employment, and have a valid bank account."
      }
    ]
  },
  {
    category: "Payment & Repayment",
    questions: [
      {
        question: "How does the repayment work?",
        answer: "Edike offers flexible repayment options tailored to your financial situation. You can choose from various repayment plans that allow you to pay back comfortably over time. All repayment details are clearly outlined before you accept the offer."
      },
      {
        question: "What are the interest rates?",
        answer: "Our interest rates are competitive and transparent. The exact rate depends on your credit profile and the repayment plan you choose. All rates and fees are clearly disclosed before you accept any offer."
      },
      {
        question: "Can I pay back early?",
        answer: "Yes! You can pay back your loan early without any penalties. Early repayment can also help reduce your total interest payments."
      },
      {
        question: "What happens if I miss a payment?",
        answer: "We understand that financial situations can change. If you're having trouble making a payment, please contact our support team as soon as possible. We work with you to find a solution that works for your situation."
      }
    ]
  },
  {
    category: "School & Beneficiaries",
    questions: [
      {
        question: "Which schools are supported?",
        answer: "Edike works with over 500 registered schools across Nigeria. You can check if your child's school is supported by searching in the app or contacting our support team."
      },
      {
        question: "Can I add multiple children?",
        answer: "Yes! You can add multiple students as beneficiaries in your Edike account. Each child can have their school fees financed separately."
      },
      {
        question: "How do I know if my school is registered?",
        answer: "When you add a beneficiary in the app, you'll be able to search for your school. If your school isn't listed, please contact our support team and we'll work to add it to our network."
      }
    ]
  },
  {
    category: "Security & Privacy",
    questions: [
      {
        question: "Is my data secure?",
        answer: "Absolutely. We employ enterprise-grade security protocols to safeguard your personal and financial information. All data is encrypted in transit and at rest using advanced encryption standards. We never share your information with third parties without your explicit consent."
      },
      {
        question: "How is my privacy protected?",
        answer: "Your privacy is our priority. We comply with all data protection regulations and only collect information necessary to provide our services. You can request that your data be deleted at any time."
      }
    ]
  },
  {
    category: "Support",
    questions: [
      {
        question: "How can I contact support?",
        answer: "You can reach our support team through the app, email at support@edike.africa, phone at +(234)7025000490, or WhatsApp. Our team is available to help you with any questions or concerns."
      },
      {
        question: "What are your support hours?",
        answer: "Our support team is available Monday through Friday, 9 AM to 6 PM WAT. For urgent matters, you can reach us via WhatsApp anytime."
      }
    ]
  }
];

const FAQPage = () => {
  return (
    <>
      <SEO
        title="Frequently Asked Questions"
        description="Find answers to common questions about Edike's school fee financing. Learn about eligibility, application process, repayment options, and more."
        canonical="https://edike.africa/faqs"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          {/* Page Hero */}
          <PageHero
            title="Frequently Asked Questions"
            description="Find answers to common questions about Edike's school fee financing services."
            image={faqHeroImage}
            imageAlt="FAQs - Get answers to your questions"
          />

          {/* FAQs Section */}
          <section className="section-padding">
            <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8">
              {faqs.map((category, categoryIndex) => (
                <motion.div
                  key={categoryIndex}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  className="mb-12 last:mb-0"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <HelpCircle className="w-6 h-6 text-primary" />
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                      {category.category}
                    </h2>
                  </div>
                  
                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`item-${categoryIndex}-${index}`}
                        className="border border-border rounded-lg mb-3 px-4 hover:border-primary/30 transition-colors"
                      >
                        <AccordionTrigger className="text-left font-semibold hover:no-underline py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </motion.div>
              ))}

              {/* Still Have Questions CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mt-16 bg-card rounded-2xl p-8 border border-border text-center"
              >
                <h3 className="text-2xl font-display font-bold text-foreground mb-4">
                  Still have questions?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Our support team is here to help. Reach out to us and we'll get back to you as soon as possible.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://wa.me/2347025000490"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 bg-[#25D366] text-white rounded-lg font-semibold hover:bg-[#25D366]/90 transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                  <a
                    href="mailto:support@edike.africa"
                    className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    Email Us
                  </a>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default FAQPage;

