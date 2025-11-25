import type { MouseEvent } from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#team' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    'Accounting & Bookkeeping',
    'Tax Returns',
    'Business Startup',
    'Payroll Services',
    'VAT Returns',
  ];

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) {
      return;
    }
    event.preventDefault();
    const targetId = href.replace('#', '');
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-white text-gray-900">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="mb-4">
              <img
                src="/logo-depotax (2).png"
                alt="DepoTax Logo"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-gray-600 mb-6">
              Professional tax and accounting services you can trust. Building long-term partnerships for your financial success.
            </p>
            <div className="flex gap-4">
              <a href="/developerhire" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-primary hover:text-white hover:skew-y-3 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="/developerhire" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-primary hover:text-white hover:skew-y-3 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="/developerhire" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-primary hover:text-white hover:skew-y-3 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="/developerhire" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-primary hover:text-white hover:skew-y-3 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(event) => handleNavigation(event, link.href)}
                    className="group inline-flex items-center gap-2 text-gray-600 hover:text-primary transition-all duration-200"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="pointer-events-none absolute left-0 -bottom-0.5 h-0.5 w-0 bg-primary transition-all duration-200 group-hover:w-full" />
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="group inline-flex items-center gap-2 text-gray-600 transition-transform duration-200 hover:translate-x-1 hover:text-primary">
                    <span className="h-1 w-1 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-gray-600">
                  123 Business Street<br />
                  London, UK<br />
                  EC1A 1BB
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-gray-600">+44 (0) 123 456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-gray-600">info@depotax.co.uk</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} DepoTax. All rights reserved.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6 text-sm">
              <div className="flex gap-6 justify-center">
                <a href="/developerhire" className="text-gray-500 hover:text-primary transition-colors">
                  Privacy Policy
                </a>
                <a href="/developerhire" className="text-gray-500 hover:text-primary transition-colors">
                  Terms of Service
                </a>
                <a href="/developerhire" className="text-gray-500 hover:text-primary transition-colors">
                  Cookie Policy
                </a>
              </div>
              <button className="w-full sm:w-auto px-6 py-2 rounded-full bg-primary text-white font-medium shadow-elegant hover:opacity-90 transition-opacity">
                Join Newsletter
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
