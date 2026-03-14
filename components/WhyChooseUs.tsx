'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from './ui/button';

export function WhyChooseUs() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <h2 className="text-7xl md:text-9xl font-heading font-black text-primary uppercase mb-12 leading-none">
              Why <br/>Choose Us
            </h2>
            <p className="text-secondary text-lg md:text-xl font-medium leading-relaxed max-w-lg mb-12 opacity-70">
              it&apos;s not just a service; it&apos;s an experience rooted in artistry, precision, and personalized attention. going beyond the standard cut and rinse, our dedicated stylists treat hair as a canvas. we take the time to understand your lifestyle, hair goals, and vision,
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="clip-arch overflow-hidden border-[8px] border-black shadow-[12px_12px_0_0_#FACC15]">
              <img 
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1500&auto=format&fit=crop" 
                alt="Our Team" 
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            <div className="mt-8">
              <h3 className="text-4xl md:text-6xl font-heading text-black uppercase leading-tight mb-4 text-center">
                More than just a haircut — <span className="text-black">it&apos;s an</span> <br/>
                <span className="text-secondary">experience.</span>
              </h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
