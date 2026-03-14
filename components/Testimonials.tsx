'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "James Wilson",
    role: "Regular Client",
    body: "it's not just a service; it's an experience rooted in artistry, precision, and personalized attention. going beyond the standard cut and rinse, our dedicated stylists treat hair as a canvas.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    color: "bg-[#FF99C8]"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 bg-[#F7F2B4] relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-12">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-heading font-black text-secondary uppercase mb-6 leading-none"
            >
              Clients About <br/>Our Work
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-6"
          >
            <div className="bg-white border-[4px] border-black shadow-[6px_6px_0_0_#000] p-6 rounded-2xl flex flex-col items-center">
              <span className="text-7xl font-heading font-black text-primary leading-none">85</span>
              <span className="text-secondary font-black text-xl uppercase tracking-widest mt-2">Reviews</span>
            </div>
            <div className="flex flex-col">
              <div className="flex text-primary mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} fill="currentColor" strokeWidth={0} className="w-6 h-6" />
                ))}
              </div>
              <span className="text-secondary font-bold uppercase tracking-wider">Average Rating</span>
            </div>
          </motion.div>
        </div>

        <div className="max-w-4xl">
          {testimonials.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <div className={`${review.color} p-12 rounded-[3.5rem] border-[6px] border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]`}>
                <div className="flex text-black mb-8 gap-2">
                  {[...Array(review.rating)].map((_, index) => (
                    <Star key={index} fill="black" strokeWidth={0} className="w-8 h-8" />
                  ))}
                </div>
                
                <p className="text-black text-2xl md:text-3xl font-heading font-bold leading-tight mb-12 opacity-90">
                  &quot;{review.body}&quot;
                </p>

                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden border-[4px] border-black rotate-6 group-hover:rotate-0 transition-transform bg-white">
                    <img 
                      src={review.image} 
                      alt={review.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-heading text-2xl text-black uppercase leading-none mb-2">{review.name}</h4>
                    <p className="text-black/60 text-sm font-bold uppercase tracking-wider">{review.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
