'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Clock, Scissors } from 'lucide-react';

const serviceCategories = [
  {
    title: "The Classic Cuts",
    description: "Expert cuts tailored to your vibe.",
    color: "bg-vibrant-orange",
    services: [
      { name: "Signature Fade", price: "₹250", duration: "45 min", description: "The cleanest fade in town." },
      { name: "Classic Cut", price: "₹200", duration: "30 min", description: "Standard grooming for a sharp look." },
      { name: "Long Hair Restyle", price: "₹400", duration: "60 min", description: "Major transformations." },
      { name: "The Buzz", price: "₹150", duration: "20 min", description: "Sharp and symmetrical." }
    ]
  },
  {
    title: "Beard & Shave",
    description: "Treat your face to some luxury.",
    color: "bg-secondary",
    services: [
      { name: "Hot Towel Shave", price: "₹300", duration: "45 min", description: "Traditional straight razor treatment." },
      { name: "Beard Sculpture", price: "₹200", duration: "30 min", description: "Precise shaping and grooming." },
      { name: "Quick Line-up", price: "₹100", duration: "15 min", description: "Keeping the edges sharp." },
      { name: "Full Service", price: "₹500", duration: "90 min", description: "Haircut + Beard treatment combo." }
    ]
  },
  {
    title: "VIP Treatments",
    description: "Premium care for your hair & scalp.",
    color: "bg-vibrant-blue",
    services: [
      { name: "Royal Hair Spa", price: "₹600", duration: "60 min", description: "Relaxing deep conditioning therapy." },
      { name: "Grey Blending", price: "₹350", duration: "30 min", description: "Subtle natural color integration." },
      { name: "Scalp Therapy", price: "₹400", duration: "45 min", description: "Invigorating treatment for scalp health." }
    ]
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-vibrant-yellow pt-40 pb-24">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-24 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block bg-black text-white px-8 py-2 rounded-full font-black text-sm uppercase tracking-widest mb-8"
          >
            Premium Grooming Menu
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-7xl md:text-9xl font-heading font-black text-black uppercase mb-8 leading-[0.9] tracking-tighter"
          >
            Style <br/><span className="text-vibrant-orange outline-text">Menu</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-black/80 font-bold max-w-2xl mx-auto"
          >
            Choose your service and experience the difference of master craftsmanship.
          </motion.p>
        </div>

        <div className="space-y-32 mb-20">
          {serviceCategories.map((category, catIndex) => (
            <div key={catIndex}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b-8 border-black pb-8">
                <div>
                  <h2 className="text-5xl md:text-7xl font-heading font-black text-black uppercase leading-none">{category.title}</h2>
                  <p className="text-xl font-bold uppercase tracking-wider text-black/50 mt-2">{category.description}</p>
                </div>
                <div className={`hidden md:block w-24 h-24 ${category.color} border-4 border-black rounded-3xl -rotate-12`}></div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {category.services.map((service, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="group bg-white p-8 rounded-[2.5rem] border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all"
                  >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 ${category.color} border-2 border-black rounded-xl`}>
                          <Scissors className="w-6 h-6 text-black" />
                        </div>
                        <h3 className="text-3xl font-heading text-black uppercase leading-none">{service.name}</h3>
                      </div>
                      <div className="bg-black text-white px-6 py-2 rounded-full text-2xl font-heading">
                        {service.price}
                      </div>
                    </div>
                    
                    <p className="text-lg text-black/60 font-bold mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-6">
                      <div className="flex items-center gap-2 text-black font-black uppercase tracking-widest text-sm">
                        <Clock className="w-5 h-5" />
                        <span>{service.duration}</span>
                      </div>
                      <Link href="/book" className="flex-grow md:flex-grow-0">
                        <Button className="w-full bg-vibrant-orange hover:bg-black text-white px-8 py-6 rounded-2xl font-heading text-xl uppercase border-2 border-black transition-all">
                          BOOK NOW
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-32">
          <div className="bg-black text-white p-12 rounded-[4rem] border-4 border-vibrant-orange shadow-[20px_20px_0px_0px_rgba(255,100,50,0.5)]">
            <h2 className="text-5xl md:text-7xl font-heading font-black uppercase mb-6">Don&apos;t See What You Need?</h2>
            <p className="text-xl md:text-2xl font-bold mb-10 text-white/70">Contact us for custom styling and group bookings.</p>
            <Link href="/contact">
              <Button className="bg-white hover:bg-vibrant-yellow text-black px-12 py-8 rounded-full font-heading text-2xl uppercase transition-all">
                GET IN TOUCH
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
