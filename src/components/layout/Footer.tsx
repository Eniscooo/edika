import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import edikeLogo from "@/assets/edike-logo.png";

const footerLinks = {
  product: [
    { label: "How It Works", href: "/how-it-works" },
    { label: "Why Choose Edike", href: "/why-choose-edike" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Get in Touch", href: "/contact" }
  ],
  support: [
    { label: "FAQs", href: "/faqs" },
    { label: "Blog", href: "/blog" },
    { label: "Gallery", href: "/gallery" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/edike.africa", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/edike.africa?igsh=aGk3MmRldDE5aTk2", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/showcase/edike-africa/", label: "LinkedIn" },
];

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <img src={edikeLogo} alt="Edike Africa" className="h-10" />
            </Link>
            <p className="text-background/70 mb-6 max-w-xs">
              Empowering African families with acessible flexible and sustainable school fees financing solution. 
              
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-display font-semibold text-background mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display font-semibold text-background mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-display font-semibold text-background mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-background mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-background/70">
                <Mail size={16} className="flex-shrink-0 min-w-4 min-h-4 text-current" strokeWidth={2} />
                <a href="mailto:support@edike.africa" className="hover:text-primary transition-colors">
                  support@edike.africa
                </a>
              </li>
              <li className="flex items-center gap-2 text-background/70">
                <Phone size={16} className="flex-shrink-0" />
                <a href="tel:+2347025000490" className="hover:text-primary transition-colors whitespace-nowrap">
                  +(234)7025000490
                </a>
              </li>
              <li className="flex items-start gap-2 text-background/70">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Lagos, Nigeria</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/60 text-sm">
              © {new Date().getFullYear()} Edike Africa. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-background/60 text-sm hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
