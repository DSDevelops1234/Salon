'use client';

import { motion } from 'framer-motion';
import { Button } from './ui/button';
import Link from 'next/link';

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1593702288056-ccbfefec2631?q=80&w=600&auto=format&fit=crop", color: "bg-[#FACC15]" },
  { src: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?q=80&w=600&auto=format&fit=crop", color: "bg-[#05533C]" },
  { src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=600&auto=format&fit=crop", color: "bg-[#FF99C8]" },
  { src: "https://images.unsplash.com/photo-1512496015851-a1fbcf6fb84b?q=80&w=600&auto=format&fit=crop", color: "bg-[#FACC15]" }
];

export function GalleryPreview() {
  return (
    <section className="py-32 bg-[#2D89FF] text-white overflow-hidden relative">
      <div className="absolute right-[-2rem] top-1/2 -translate-y-1/2 hidden lg:block">
        <span className="text-[12rem] font-heading font-black text-white opacity-10 rotate-90 inline-block tracking-widest leading-none">
          GALLERY
        </span>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-heading font-black uppercase tracking-tight leading-none mb-6"
            >
              Glimpse of <br/>our work
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Link href="/gallery">
              <Button className="bg-primary hover:bg-secondary text-white rounded-xl px-12 py-8 uppercase font-bold text-sm tracking-widest border-[3px] border-black shadow-[4px_4px_0_0_#000]">
                See Gallery
              </Button>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {galleryImages.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${item.color} rounded-[4rem] p-5 aspect-[4/5] border-[6px] border-black shadow-[10px_10px_0_0_#000]`}
            >
              <img 
                src={item.src} 
                alt={`Style preview ${index + 1}`}
                className="w-full h-full object-cover rounded-[3rem] border-[4px] border-black"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
