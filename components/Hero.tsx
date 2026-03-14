'use client';

import { motion } from 'framer-motion';
import { Button } from './ui/button';
import Link from 'next/link';
import { Scissors } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen bg-secondary overflow-hidden pt-12 pb-20">
      {/* Background Yellow Wavy Line */}
      <div className="absolute top-1/2 left-0 w-full h-1 bg-accent/20 -translate-y-12 rotate-[-5deg] scale-150 blur-sm" />
      
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="text-center max-w-6xl mx-auto mb-20 relative">
          
          {/* Top Scissors and Dashed Line */}
          <div className="absolute -top-10 left-0 w-full flex items-center justify-center opacity-90">
             <div className="relative w-full flex items-center">
                <motion.div 
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="bg-primary p-2 rounded-full absolute -left-4 z-20"
                >
                  <Scissors className="w-8 h-8 text-white -rotate-90" />
                </motion.div>
                <div className="w-full h-[6px] border-t-[6px] border-dashed border-accent opacity-50 ml-8" />
             </div>
          </div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-9xl lg:text-[12rem] font-heading font-black text-white uppercase leading-[0.8] mb-8 relative"
          >
            CLASSIC CUTS, <br/>
            MODERN LOOKS <br/>
            THE BEST
          </motion.h1>

          {/* Bottom Scissors and Dashed Line */}
          <div className="absolute -bottom-4 right-0 w-full flex items-center justify-center opacity-90">
             <div className="relative w-full flex items-center group">
                <div className="w-full h-[6px] border-t-[6px] border-dashed border-accent opacity-50 mr-8" />
                <motion.div 
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="bg-primary p-2 rounded-full absolute -right-4 z-20"
                >
                  <Scissors className="w-8 h-8 text-white rotate-90" />
                </motion.div>
             </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12"
          >
            <p className="text-white font-medium text-lg uppercase tracking-widest mb-8 max-w-xl mx-auto opacity-80 decoration-accent decoration-wavy underline underline-offset-8">
              we combine tradition with trend. From sharp fades to classic shaves get a grooming experience built just for you.
            </p>
            
            <Link href="/book">
              <Button size="lg" className="bg-primary hover:bg-white text-white hover:text-black text-sm px-8 py-6 rounded-full font-bold uppercase transition-all shadow-xl">
                Book An Appointment
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Pill-shaped Image Portraits */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 max-w-5xl mx-auto">
          {[
            { img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=400&auto=format&fit=crop", color: "bg-[#05533C]" },
            { img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=400&auto=format&fit=crop", color: "bg-accent" },
            { img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=400&auto=format&fit=crop", color: "bg-[#FF99C8]" },
            { img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=400&auto=format&fit=crop", color: "bg-[#2D89FF]" }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`${item.color} rounded-t-[10rem] rounded-b-[10rem] p-3 aspect-[2/3] overflow-hidden border-[6px] border-black shadow-[8px_8px_0_0_#000]`}
            >
              <img 
                src={item.img} 
                alt="Style" 
                className="w-full h-full object-cover rounded-t-[8rem] rounded-b-[8rem]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
