"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  threadType: string;
  classes: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Ornate Gold Couture",
    category: "Luxury Bridal Wear",
    image: "/images/gallery-gold.png",
    threadType: "Metallic & Sequin Threads",
    classes: "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto md:min-h-[520px] h-full",
  },
  {
    id: 2,
    title: "Pastel Spring Flora",
    category: "Traditional Ethnic Wear",
    image: "/images/gallery-floral.png",
    threadType: "Leechee Texturized Yarn",
    classes: "md:col-span-1 md:row-span-1 aspect-[4/3] h-full",
  },
  {
    id: 3,
    title: "The Shade Spectrum",
    category: "Product Collection",
    image: "/images/gallery-spools.png",
    threadType: "Polyester Embroidery Threads",
    classes: "md:col-span-1 md:row-span-1 aspect-[4/3] h-full",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 md:py-24 border-b border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 self-start bg-brand-gold/10 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
            <span className="text-brand-blue text-xs font-semibold uppercase tracking-wider">Visual Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-blue font-semibold tracking-tight">
            Artistry in Every Stitch
          </h2>
          <p className="text-brand-text/75 text-sm sm:text-base max-w-2xl leading-relaxed mt-1">
            See the brilliant shine, bulk coverage, and pristine stitch rendering achieved by fashion designers and textile houses using Gajanand Rayon threads.
          </p>
        </div>

        {/* Premium Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`relative overflow-hidden rounded-md group border border-brand-gold/10 shadow-sm flex flex-col ${item.classes}`}
            >
              {/* Image Container */}
              <div className="relative w-full h-full min-h-[250px] md:min-h-0 flex-grow">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-750 group-hover:scale-105"
                  sizes={item.id === 1 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                  priority={item.id === 1}
                />
              </div>

              {/* Overlay with info */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/30 to-transparent opacity-85 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="transform md:translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex flex-col gap-1 text-brand-cream">
                  <span className="text-[10px] text-brand-gold font-semibold uppercase tracking-widest">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-serif font-bold tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-cream/80 border-t border-brand-gold/20 pt-2 mt-1">
                    Crafted using: <span className="font-semibold text-brand-gold">{item.threadType}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
