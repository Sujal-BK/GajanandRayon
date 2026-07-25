"use client";

import Image from "next/image";
import { Mail, Phone, MapPin, Globe, ChevronRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = targetElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="border-t border-brand-gold/15 py-12 md:py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          {/* Left Column: Brand & Logo */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="relative w-[240px] h-[80px]">
              <Image
                src="/logo.png"
                alt="Gajanand Rayon Logo"
                fill
                className="object-contain object-left"
                sizes="240px"
              />
            </div>
            <p className="text-brand-text/75 text-sm max-w-sm mt-2 leading-relaxed">
              Supplier of premium quality, high-tenacity embroidery threads. Supplying exquisite shine, high durability, and smooth runability to global textile partners.
            </p>
          </div>

          {/* Middle Column: Quick Links */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="text-brand-blue font-serif font-semibold text-base tracking-wide uppercase">
              Quick Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "Home", href: "#home" },
                { label: "About Us", href: "#about" },
                { label: "Our Products", href: "#products" },
                { label: "Quality Standards", href: "#quality" },
                { label: "Gallery", href: "#gallery" },
                { label: "Contact Us", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="group inline-flex items-center gap-1.5 text-sm text-brand-text/80 hover:text-brand-blue transition-colors duration-200"
                  >
                    <ChevronRight size={12} className="text-brand-gold group-hover:translate-x-0.5 transition-transform" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Contact Info */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="text-brand-blue font-serif font-semibold text-base tracking-wide uppercase">
              Head Office
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex gap-3 text-sm text-brand-text/80">
                <MapPin size={18} className="text-brand-gold shrink-0 mt-0.5" />
                <span>Ground Floor, B-57, Patel Nagar, A. K. Road, Near Bhavani Circle, Surat - 395008</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-brand-text/80">
                <Phone size={18} className="text-brand-gold shrink-0" />
                <a href="tel:+919664953184" className="hover:text-brand-blue transition-colors">
                  +91 96649 53184
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-brand-text/80">
                <Mail size={18} className="text-brand-gold shrink-0" />
                <a href="mailto:sujalkachdiya@gmail.com" className="hover:text-brand-blue transition-colors">
                  sujalkachdiya@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-gold/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-text/60">
          <p>© {currentYear} Gajanand Rayon. All Rights Reserved.</p>
          <p className="flex gap-4">
            <a href="#" className="hover:text-brand-blue transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-brand-blue transition-colors">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
