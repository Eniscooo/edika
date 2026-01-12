import { motion } from "framer-motion";
import edikeLogo from "@/assets/edike-logo.png";

const footerLinks = {
  product: [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
    { label: "Repayment Calculator", href: "#calculator" },
    { label: "Partner Schools", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press", href: "#" },
  ],
  support: [
    { label: "Help Center", href: "#" },
    { label: "Contact Us", href: "#contact" },
    { label: "FAQs", href: "#" },
    { label: "WhatsApp", href: "https://wa.me/2348012345678" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

const socialLinks = [
  { label: "Facebook", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
];

export const Footer = () => {
  return (
    <footer className="bg-foreground text-muted py-16 lg:py-20">
      <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Logo & Description */}
          <div className="col-span-2">
            <a href="#" className="inline-block mb-4">
              <img src={edikeLogo} alt="Edike Africa" className="h-10 brightness-0 invert" />
            </a>
            <p className="text-muted/70 text-sm leading-relaxed max-w-xs mb-6">
              Empowering African parents to give their children the education
              they deserve through flexible, dignified school fee financing.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-muted/60 hover:text-primary-foreground transition-colors text-sm"
                >
                  {link.label.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* App Store Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 pb-12 border-b border-muted/20">
          <a
            href="#"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-muted/10 hover:bg-muted/20 transition-colors"
          >
            <svg className="w-7 h-7 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
            <div className="text-left">
              <div className="text-xs text-muted/70">Download on the</div>
              <div className="text-sm font-semibold text-primary-foreground">App Store</div>
            </div>
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-muted/10 hover:bg-muted/20 transition-colors"
          >
            <svg className="w-7 h-7 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 9.291l-2.302 2.302-8.634-8.935z"/>
            </svg>
            <div className="text-left">
              <div className="text-xs text-muted/70">Get it on</div>
              <div className="text-sm font-semibold text-primary-foreground">Google Play</div>
            </div>
          </a>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted/60">
          <p>© {new Date().getFullYear()} Edike Africa. All rights reserved.</p>
          <p>Made with ❤️ for African families</p>
        </div>
      </div>
    </footer>
  );
};
