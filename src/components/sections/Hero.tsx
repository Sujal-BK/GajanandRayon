"use client";

import { motion } from "framer-motion";
import { ArrowDown, Spool, CheckCircle } from "lucide-react";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const targetElement = document.getElementById(id);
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
    <section
      id="home"
      className="relative min-h-[90vh] flex flex-col justify-center pt-28 pb-12 md:py-24 overflow-hidden border-b border-brand-gold/10"
    >
      {/* Abstract Background Design Elements */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-gold/5 rounded-full filter blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-brand-blue/5 rounded-full filter blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Copy (8 columns on large screens) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col gap-6"
            >
              {/* Tagline */}
              <div className="inline-flex items-center gap-2 self-start bg-brand-gold/10 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
                <span className="text-brand-blue text-xs font-semibold uppercase tracking-wider">
                  Exquisite Embroidery Yarn
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-brand-blue font-semibold tracking-tight leading-[1.1]">
                Lustrous Threads. <br />
                <span className="text-brand-gold">Exquisite</span> Results.
              </h1>

              {/* Description */}
              <p className="text-brand-text/80 text-base sm:text-lg max-w-xl leading-relaxed">
                Gajanand Rayon supplies premium-grade embroidery threads designed for high-speed multi-head machines. Deliver unmatched luster, color fastness, and zero-breakage durability to your textile products.
              </p>

              {/* CTA Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <button
                  onClick={() => handleScrollTo("products")}
                  className="inline-flex items-center justify-center bg-brand-blue text-brand-cream text-sm font-semibold uppercase tracking-wider px-8 py-3.5 rounded-sm hover:bg-brand-gold hover:text-brand-blue transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Explore Products
                </button>
                <button
                  onClick={() => handleScrollTo("contact")}
                  className="inline-flex items-center justify-center border border-brand-blue/30 text-brand-blue text-sm font-semibold uppercase tracking-wider px-8 py-3.5 rounded-sm hover:bg-brand-blue hover:text-brand-cream transition-all duration-300"
                >
                  Request Samples
                </button>
              </div>
            </motion.div>
          </div>

          {/* Hero Visual Card (5 columns) */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="bg-brand-blue text-brand-cream rounded-lg p-8 md:p-10 shadow-2xl relative border border-brand-gold/15 overflow-hidden"
            >
              {/* Visual background gradient texture */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full filter blur-xl" />

              <h3 className="font-serif text-2xl mb-6 text-brand-gold font-medium">Why Gajanand Rayon?</h3>
              
              <div className="flex flex-col gap-6">
                {[
                  {
                    title: "Premium Tensile Strength",
                    desc: "Zero-breakage performance on high-speed industrial embroidery setups.",
                  },
                  {
                    title: "Exceptional Luster & Shine",
                    desc: "Stunning light reflection for luxury apparel and intricate lace embroidery.",
                  },
                  {
                    title: "Superior Color Fastness",
                    desc: "Chlorine resistant, bleach fast, and retains color shade wash after wash.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="bg-brand-gold/15 text-brand-gold p-1.5 rounded mt-0.5">
                      <CheckCircle size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-brand-cream tracking-wide">{item.title}</h4>
                      <p className="text-xs text-brand-cream/70 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
