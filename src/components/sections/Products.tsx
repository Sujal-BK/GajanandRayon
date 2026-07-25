"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ShieldAlert, ArrowRight, X } from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  benefits: string[];
  specs: {
    [key: string]: string;
  };
}

const productsData: Product[] = [
  {
    id: "sequin",
    name: "Sequin Thread",
    category: "Lustrous Specialty Thread",
    image: "/images/sequin.jpg",
    description: "Specially engineered thread with high flexibility and friction resistance. Designed to securely bind and hold sequins on luxury fabrics during intensive, high-speed automated sequin attachments.",
    benefits: [
      "Frictionless feed through sequin-dispensing attachments",
      "Superior knot stability prevents sequin detachment",
      "Translucent properties that blend perfectly with colored sequins",
    ],
    specs: {
      Composition: "Premium Texturized Polyester Core",
      "Count Range": "75D/2, 120D/2",
      Elongation: "18% - 22%",
      Applications: "High-end party wear, bridal couture, sequined patches & motifs",
    },
  },
  {
    id: "leechee",
    name: "Leechee Thread",
    category: "Premium Texturized Yarn",
    image: "/images/leechee.jpg",
    description: "Our signature texturized embroidery yarn with a soft, cloud-like matte-lustrous feel. It provides high surface coverage, making it ideal for dense fill stitches, heavy embroidery, and volume detailing.",
    benefits: [
      "Excellent bulk coverage reduces stitch count requirements",
      "Luxurious soft-to-touch texture on skin-facing embroidery",
      "Outstanding stitch definition for large-scale patterns",
    ],
    specs: {
      Composition: "High-Bulk Soft Viscose-Blend",
      "Count Range": "150D/1, 300D/1",
      Elongation: "20% - 25%",
      Applications: "Traditional Indian wear, Kurti borders, heavy ethnic patches, bath linens",
    },
  },
  {
    id: "polyester",
    name: "Polyester Thread",
    category: "High-Tenacity Industrial Thread",
    image: "/images/polyester.jpg",
    description: "Sourced from high-tenacity, low-shrinkage polyester filaments. Designed specifically to endure heavy bleaching, chemical washes, stone-washing, and constant sunlight exposure without fading or breaking.",
    benefits: [
      "Extreme tensile strength for multi-head machines running at 1000+ RPM",
      "Excellent chemical fastness against chlorine bleaching",
      "Perfect lubrication reduces needle heat and skipped stitches",
    ],
    specs: {
      Composition: "100% High-Tenacity Trilobal Polyester",
      "Count Range": "120D/2 (Standard 40wt), 75D/2 (Fine 60wt)",
      Elongation: "15% - 19%",
      Applications: "Workwear, uniforms, denim garments, children's clothing, activewear",
    },
  },
];

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleOpenSpecs = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseSpecs = () => {
    setSelectedProduct(null);
  };

  return (
    <section id="products" className="py-16 md:py-24 border-b border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 self-start bg-brand-gold/10 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
              <span className="text-brand-blue text-xs font-semibold uppercase tracking-wider">Product Catalog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-brand-blue font-semibold tracking-tight">
              Our Premium Thread Collection
            </h2>
          </div>
          <p className="text-brand-text/75 text-sm sm:text-base max-w-md leading-relaxed">
            Discover threads engineered with advanced dyeing technology and lubrication, tailored specifically for industrial embroidery.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {productsData.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-brand-cream border border-brand-gold/15 rounded-md overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-gold/30 transition-all duration-300 flex flex-col h-full group"
            >
              {/* Product Image Wrapper */}
              <div className="relative aspect-square w-full bg-white overflow-hidden border-b border-brand-gold/10">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Visual Accent Badge */}
                <div className="absolute top-4 left-4 bg-brand-blue/90 text-brand-cream text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-sm backdrop-blur-xs">
                  {product.category}
                </div>
              </div>

              {/* Product Content */}
              <div className="p-6 flex flex-col flex-grow gap-4">
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-xl font-serif font-semibold text-brand-blue group-hover:text-brand-gold transition-colors duration-200">
                    {product.name}
                  </h3>
                  <p className="text-brand-text/80 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {product.description}
                  </p>
                </div>

                {/* Benefits bullets */}
                <ul className="flex flex-col gap-2 mt-2">
                  {product.benefits.slice(0, 2).map((benefit, bIdx) => (
                    <li key={bIdx} className="flex gap-2 items-start text-xs text-brand-text/75">
                      <Check size={14} className="text-brand-gold shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* Action Buttons */}
                <div className="mt-auto pt-4 flex items-center justify-between border-t border-brand-gold/10">
                  <button
                    onClick={() => handleOpenSpecs(product)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-blue hover:text-brand-gold transition-colors duration-200"
                  >
                    Specifications
                    <ArrowRight size={14} />
                  </button>
                  <button
                    onClick={() => {
                      const contactForm = document.getElementById("contact");
                      if (contactForm) {
                        contactForm.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="text-xs font-medium text-brand-text/60 hover:text-brand-blue hover:underline transition-colors"
                  >
                    Inquire Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>

      {/* Specifications Lightbox Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <div 
            onClick={handleCloseSpecs}
            className="fixed inset-0 bg-brand-dark/40 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-brand-cream border border-brand-gold/20 rounded-md max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseSpecs}
                className="absolute top-4 right-4 p-1.5 text-brand-cream hover:text-brand-gold transition-colors bg-brand-blue/50 hover:bg-brand-blue/80 rounded-full z-20"
                aria-label="Close details"
              >
                <X size={18} />
              </button>

              {/* Lightbox Image header */}
              <div className="relative h-48 bg-white border-b border-brand-gold/10">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 480px) 100vw, 480px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent flex items-end p-6">
                  <div>
                    <span className="text-[10px] text-brand-gold font-semibold uppercase tracking-widest">
                      {selectedProduct.category}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-brand-cream mt-0.5">
                      {selectedProduct.name}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Lightbox specs */}
              <div className="p-6 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h4 className="text-xs uppercase font-semibold text-brand-blue tracking-wider">
                    Technical Specifications
                  </h4>
                  <div className="flex flex-col gap-2.5 mt-1">
                    {Object.entries(selectedProduct.specs).map(([key, val]) => (
                      <div key={key} className="flex justify-between items-start gap-4 border-b border-brand-gold/10 pb-2 text-xs">
                        <span className="font-medium text-brand-text/60 uppercase tracking-wide shrink-0">
                          {key}
                        </span>
                        <span className="text-brand-blue font-semibold text-right">
                          {val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h4 className="text-xs uppercase font-semibold text-brand-blue tracking-wider">
                    Key Performance Factors
                  </h4>
                  <ul className="flex flex-col gap-2 mt-1">
                    {selectedProduct.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex gap-2 items-start text-xs text-brand-text/80">
                        <Check size={14} className="text-brand-gold shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    handleCloseSpecs();
                    const contactForm = document.getElementById("contact");
                    if (contactForm) {
                      contactForm.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="w-full text-center py-3 bg-brand-blue text-brand-cream text-xs font-semibold uppercase tracking-widest rounded-sm hover:bg-brand-gold hover:text-brand-blue transition-colors shadow-md mt-2"
                >
                  Request Technical Sample
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
