"use client";

import { motion } from "framer-motion";
import { Sparkles, Activity, ShieldCheck, Flame } from "lucide-react";

export default function Quality() {
  const qualityFeatures = [
    {
      icon: <Activity className="text-brand-gold" size={24} />,
      title: "Optimized Tensile Strength",
      desc: "Our threads undergo intensive tension testing to ensure minimal elongation and high breaking strength. This translates directly to zero thread breaks, even during complex, high-stitch embroidery files on multi-head automated machines running at top speeds.",
    },
    {
      icon: <Sparkles className="text-brand-gold" size={24} />,
      title: "High-Luster Finish",
      desc: "Made from premium filaments with advanced spinning methods, Gajanand Rayon threads reflect light evenly. This creates a brilliant, rich sheen that enhances embroidery artwork, providing a luxurious finish suitable for premium couture.",
    },
    {
      icon: <ShieldCheck className="text-brand-gold" size={24} />,
      title: "Superior Color Fastness",
      desc: "Using ISO-certified dyeing standards, our threads resist bleeding or fading. They maintain shade consistency across batches and are resistant to bleaching agents, laundry chemicals, sweat, and exposure to intense sunlight.",
    },
    {
      icon: <Flame className="text-brand-gold" size={24} />,
      title: "Specialized Silicone Lubrication",
      desc: "Each spindle of thread is treated with a uniform layer of advanced heat-dispersing silicone lubrication. This reduces needle friction, prevents needle heat build-up, and ensures smooth passage, protecting both the needle and the fabric.",
    },
  ];

  return (
    <section id="quality" className="py-16 md:py-24 border-b border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col gap-12">
          {/* Section Header */}
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 self-start bg-brand-gold/10 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
              <span className="text-brand-blue text-xs font-semibold uppercase tracking-wider">Quality Assurance</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-brand-blue font-semibold tracking-tight">
              Engineered for Flawless Embroidery
            </h2>
            <p className="text-brand-text/75 text-sm sm:text-base max-w-2xl leading-relaxed mt-1">
              We understand that machine downtime is costly. That is why Gajanand Rayon threads are sourced and supplied to prevent thread snaps, needle breaks, and tension issues, ensuring continuous production.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {qualityFeatures.map((feat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex gap-5 p-6 bg-brand-blue/5 border border-brand-gold/10 rounded-md hover:border-brand-gold/25 hover:bg-brand-blue/[0.08] transition-all duration-300"
              >
                <div className="bg-brand-cream border border-brand-gold/15 p-3 rounded-md self-start shrink-0 text-brand-blue shadow-sm">
                  {feat.icon}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-base sm:text-lg font-serif font-semibold text-brand-blue">
                    {feat.title}
                  </h3>
                  <p className="text-brand-text/80 text-xs sm:text-sm leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
