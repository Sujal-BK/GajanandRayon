"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import { useActiveSection } from "@/hooks/useActiveSection";

interface NavItem {
  label: string;
  href: string;
  id: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About Us", href: "#about", id: "about" },
  { label: "Products", href: "#products", id: "products" },
  { label: "Quality", href: "#quality", id: "quality" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const activeSection = useActiveSection(navItems.map(item => item.id));

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      // Calculate header height offset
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-cream/80 backdrop-blur-md shadow-sm border-b border-brand-gold/15 py-2.5"
          : "bg-transparent py-4"
      }`}
    >
      {/* Align within the main 7xl container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2 group relative z-[60]"
        >
          <div className="relative w-[150px] h-[50px] md:w-[210px] md:h-[70px] transition-transform duration-300 group-hover:scale-[1.02]">
            <Image
              src="/logo.png"
              alt="Gajanand Rayon Logo"
              fill
              className="object-contain object-left"
              priority
              sizes="(max-width: 640px) 150px, 210px"
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 relative py-1 ${
                activeSection === item.id || (item.id === "home" && activeSection === "")
                  ? "text-brand-blue font-semibold"
                  : "text-brand-text/75 hover:text-brand-blue"
              }`}
            >
              {item.label}
              {/* Active bottom indicator line */}
              {(activeSection === item.id || (item.id === "home" && activeSection === "")) && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold rounded-full animate-fade-in-up" />
              )}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="inline-flex items-center gap-2 bg-brand-blue text-brand-cream text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-sm hover:bg-brand-gold hover:text-brand-blue transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Contact Us
            <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-1.5 text-brand-text hover:text-brand-blue transition-colors focus:outline-none relative z-[60]"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-brand-cream z-50 flex flex-col px-6 pt-24 pb-8 overflow-hidden animate-fade-in-up">
          <nav className="flex flex-col gap-6 mb-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-lg font-medium tracking-wide py-2 border-b border-brand-gold/5 ${
                  activeSection === item.id || (item.id === "home" && activeSection === "")
                    ? "text-brand-blue font-bold pl-2 border-l-2 border-brand-gold"
                    : "text-brand-text/80 hover:text-brand-blue"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="w-full text-center py-3 bg-brand-blue text-brand-cream text-sm font-semibold uppercase tracking-wider rounded-sm hover:bg-brand-gold hover:text-brand-blue transition-colors shadow-sm"
          >
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
}
