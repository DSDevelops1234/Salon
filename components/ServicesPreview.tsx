'use client';

import { motion } from 'framer-motion';
import { Button } from './ui/button';
import Link from 'next/link';

const previewServices = [
  {
    title: "Classic Haircut",
    description: "Experience the pinnacle of grooming with our classic haircuts, where tradition meets contemporary style.",
    color: "bg-[#2D89FF]",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Beard Trim Shape",
    description: "Experience the pinnacle of grooming with our classic haircuts, where tradition meets contemporary style.",
    color: "bg-[#05533C]",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Hot Towel Shave",
    description: "Experience the pinnacle of grooming with our classic haircuts, where tradition meets contemporary style.",
    color: "bg-[#FF99C8]",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop"
  }
];

export function ServicesPreview() {
  return (
    <section className="py-32 bg-[#F7F2B4]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-6">
          <div className="max-w-3xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-heading font-black text-secondary uppercase mb-6 leading-none"
            >
              Our Services
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-secondary text-lg md:text-xl font-medium max-w-2xl opacity-80"
            >
              it&apos;s not just a service; it&apos;s an experience rooted in artistry, precision, and personalized attention. Going beyond the standard cut and rinse,
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Link href="/services">
              <Button className="bg-primary hover:bg-secondary text-white rounded-xl px-10 py-8 font-bold text-sm uppercase tracking-wider border-[3px] border-black shadow-[4px_4px_0_0_#000]">
                See All Services
              </Button>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {previewServices.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`${service.color} rounded-[3rem] overflow-hidden border-[6px] border-black shadow-[10px_10px_0_0_#000] p-6 text-white`}
            >
              <div className="aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 border-[4px] border-black">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-3xl font-heading font-black mb-4 uppercase tracking-wide">{service.title}</h3>
                <p className="text-white/80 text-sm mb-8 leading-relaxed">
                  {service.description}
                </p>
                <Link href="/book">
                  <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black rounded-lg px-6 font-bold uppercase text-xs">
                    More Details
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
