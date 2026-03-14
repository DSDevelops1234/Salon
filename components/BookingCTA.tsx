'use client';

import { motion } from 'framer-motion';
import { Button } from './ui/button';
import Link from 'next/link';

export function BookingCTA() {
  return (
    <section className="py-32 bg-vibrant-orange relative overflow-hidden">
      {/* Decorative patterns or shapes can go here */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full -ml-40 -mb-40 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <span className="bg-black text-white px-6 py-2 rounded-full font-bold text-sm tracking-widest uppercase">
              Limited slots available
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-9xl font-heading font-black text-black uppercase mb-8 leading-none tracking-tighter"
          >
            Ready for a <br/>New Look?
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-black/80 mb-12 max-w-2xl font-medium leading-tight"
          >
            Experience the best grooming service in town. Our master stylists are ready to transform your style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <Link href="/book">
              <Button className="bg-black hover:bg-white text-white hover:text-black text-2xl px-16 py-10 rounded-full font-heading uppercase transition-all shadow-2xl hover:scale-105 active:scale-95">
                BOOK NOW
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" className="border-4 border-black bg-transparent hover:bg-black text-black hover:text-white text-2xl px-16 py-10 rounded-full font-heading uppercase transition-all">
                VIEW SERVICES
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
