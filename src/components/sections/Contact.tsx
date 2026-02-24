import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { MessageCircle, Mail, Phone, MapPin, ArrowRight, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAppStoreUrl } from "@/utils/appStore";

// Contact form endpoint (PHP script with PHPMailer). Set in .env as VITE_CONTACT_FORM_URL
const CONTACT_FORM_URL = import.meta.env.VITE_CONTACT_FORM_URL || "";

const subjectOptions = [
  { value: "inquiries", label: "General inquiries" },
  { value: "deleting-account", label: "Deleting account" },
  { value: "payment-repayment", label: "Payment / repayment" },
  { value: "school-application", label: "School or application help" },
  { value: "feedback", label: "Feedback" },
  { value: "partnership", label: "Partnership or collaboration" },
  { value: "other", label: "Other" },
];

const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Subject is required"),
  description: z.string().min(1, "Message is required"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Chat with us directly",
    action: "Start Chat",
    href: "https://wa.me/2347025000490",
  },
  {
    icon: Mail,
    title: "Email",
    description: "support@edike.africa",
    action: "Send Email",
    href: "mailto:support@edike.africa",
  },
  {
    icon: Phone,
    title: "Phone",
    description: "+(234)7025000490",
    action: "Call Us",
    href: "tel:+2347025000490",
  },
];

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      description: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitError(null);
    setIsSubmitting(true);

    if (CONTACT_FORM_URL) {
      try {
        const subjectLabel = subjectOptions.find((o) => o.value === data.subject)?.label ?? data.subject;
        const res = await fetch(CONTACT_FORM_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            phone: data.phone || "",
            subject: subjectLabel,
            description: data.description,
          }),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || (json && (json as { success?: boolean }).success === false)) {
          throw new Error((json as { error?: string })?.error || "Failed to send");
        }
        setSubmitted(true);
        form.reset();
      } catch (e) {
        setSubmitError("Something went wrong. Please try again or contact us via WhatsApp/email.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setSubmitted(true);
      form.reset();
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-card">
      <div className="container-tight mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              We're here to <span className="text-primary">help</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Have questions about Edike? Need help with your application? We're
              just a message away. Our friendly support team is ready to guide
              you through every step.
            </p>

            <div className="flex items-center gap-3 text-muted-foreground mb-8">
              <MapPin className="w-5 h-5 text-primary" />
              <span>Lagos, Nigeria</span>
            </div>

            {/* Contact Form */}
            {!submitted && (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="you@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone number <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="+234 000 000 0000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subject</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value || undefined}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select option" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {subjectOptions.map((opt) => (
                                <SelectItem key={opt.value} value={opt.value}>
                                  {opt.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Your message..." rows={4} className="resize-none" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {submitError && (
                    <p className="text-sm text-destructive">{submitError}</p>
                  )}
                  <Button type="submit" className="w-full sm:w-auto" size="lg" disabled={isSubmitting}>
                    <Send className="w-4 h-4 mr-2" />
                    {isSubmitting ? "Sending..." : "Submit"}
                  </Button>
                </form>
              </Form>
            )}
          </motion.div>

          {/* Right - Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="group flex items-center justify-between p-6 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-large transition-all duration-300"
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-xl bg-teal-light flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <method.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{method.title}</h3>
                    <p className="text-muted-foreground">{method.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-primary font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="hidden sm:inline">{method.action}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.a>
            ))}

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="bg-hero-gradient rounded-2xl p-8 text-center"
            >
              <h3 className="text-xl font-bold text-primary-foreground mb-3">
                Ready to get started?
              </h3>
              <p className="text-primary-foreground/80 mb-6">
                Join thousands of parents who trust Edike
              </p>
              <Button variant="heroOutline" size="lg" className="w-full sm:w-auto" asChild>
                <a 
                  href={getAppStoreUrl()} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Start Your Application
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Parting message - between/below the two columns */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 pt-8 border-t border-border text-center"
        >
          <div className="rounded-2xl border border-border bg-teal-light/50 p-6 max-w-2xl mx-auto">
            {submitted ? (
              <p className="text-lg font-medium text-foreground">
                Thank you for your message. We&apos;ll get back to you soon.
              </p>
            ) : (
              <>
                <p className="text-foreground font-medium mb-2">
                  &quot;We&apos;re here to help you through every step.&quot;
                </p>
                <p className="text-sm text-muted-foreground">
                  — The Edike Support Team
                </p>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
