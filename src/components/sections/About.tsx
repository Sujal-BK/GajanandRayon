"use client";

import { motion } from "framer-motion";
import { Award, Compass, ShieldCheck, Zap } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <ShieldCheck className="text-brand-gold" size={24} />,
      title: "Unyielding Quality",
      desc: "Every batch of thread goes through stringent checks for tensile strength, consistency, and luster, matching global standards.",
    },
    {
      icon: <Award className="text-brand-gold" size={24} />,
      title: "Decades of Heritage",
      desc: "Rooted in Surat, the textile hub of India, we carry decades of expertise in spinning, texturizing, and dyeing premium yarns.",
    },
    {
      icon: <Zap className="text-brand-gold" size={24} />,
      title: "Advanced Runability",
      desc: "Specially lubricated and finished threads optimized for frictionless passage through high-speed multi-head embroidery machines.",
    },
    {
      icon: <Compass className="text-brand-gold" size={24} />,
      title: "Ecological Integrity",
      desc: "Our production adopts sustainable dye methodologies and responsibly sourced fibers, protecting our environment and operators.",
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 border-b border-brand-gold/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: About Title and Introduction */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start bg-brand-gold/10 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
              <span className="text-brand-blue text-xs font-semibold uppercase tracking-wider">Our Heritage</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif text-brand-blue font-semibold tracking-tight leading-tight">
              Crafting the Standard <br />
              of Embroidery Since 1996
            </h2>

            <p className="text-brand-text/80 text-sm sm:text-base leading-relaxed">
              At Gajanand Rayon, our philosophy centers on providing the finest threads that bring creative designs to life. We specialize in supplying threads that exhibit rich vibrancy and exceptional physical properties.
            </p>
            
            <p className="text-brand-text/80 text-sm sm:text-base leading-relaxed">
              Surat is the home of Indian textiles, and we have proudly served its top embroidery houses and exported to global markets, establishing Gajanand Rayon as a signature of reliability, trust, and premium finish.
            </p>

            <div className="mt-4 p-5 bg-brand-blue/5 border-l-2 border-brand-gold rounded-r-md">
              <p className="text-brand-blue font-serif italic text-sm leading-relaxed">
                &ldquo;We don&apos;t just supply threads; we weave the foundation of intricate artistry.&rdquo;
              </p>
              <p className="text-brand-text/60 text-xs uppercase tracking-wider font-semibold mt-3 text-right">
                — Founder, Gajanand Rayon
              </p>
            </div>
          </div>

          {/* Right Side: Core Values Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-brand-cream border border-brand-gold/15 p-6 rounded-md shadow-sm hover:shadow-md hover:border-brand-gold/30 transition-all duration-300 flex flex-col gap-4"
              >
                <div className="bg-brand-blue/5 p-3 rounded-sm self-start">
                  {val.icon}
                </div>
                <h3 className="text-base font-semibold text-brand-blue tracking-wide">
                  {val.title}
                </h3>
                <p className="text-brand-text/75 text-xs sm:text-sm leading-relaxed">
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
