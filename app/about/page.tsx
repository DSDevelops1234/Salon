'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Scissors, Star, Users, Award, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-24 overflow-hidden">
      {/* Hero Section */}
      <section className="bg-vibrant-beige py-24 relative overflow-hidden mb-24 border-b-8 border-black">
        {/* Decorative elements */}
        <div className="absolute top-10 right-10 w-64 h-64 bg-secondary rounded-full blur-3xl opacity-20" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-vibrant-orange rounded-full blur-3xl opacity-20" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-black text-white px-6 py-2 rounded-full font-black uppercase tracking-widest text-sm mb-8 shadow-[4px_4px_0px_0px_rgba(255,100,50,1)]">
                <Scissors className="w-5 h-5 text-vibrant-orange" /> SINCE 2024
              </div>
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-heading font-black text-black leading-none uppercase tracking-tighter mb-8">
                NOT JUST <br /> <span className="text-vibrant-orange underline decoration-[12px] underline-offset-[10px]">A CUT</span>
              </h1>
              <p className="text-2xl font-bold text-black/70 mb-10 leading-relaxed max-w-xl">
                Founded in 2024, BARBR was born out of a desire to elevate the traditional barbershop experience. We blend classic artistry with a vibrant, high-energy aesthetic.
              </p>
              <Link href="/book">
                <Button className="bg-black hover:bg-vibrant-orange text-white font-heading text-3xl uppercase px-12 py-10 rounded-[2rem] border-4 border-black transition-all shadow-[10px_10px_0px_0px_rgba(255,100,50,1)] active:shadow-none active:translate-x-1 active:translate-y-1">
                  BOOK THE EXPERIENCE
                  <ArrowRight className="w-8 h-8 ml-3" strokeWidth={3} />
                </Button>
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square relative flex items-center justify-center">
                 {/* Floating background circle */}
                <div className="absolute inset-0 bg-vibrant-yellow rounded-full border-8 border-black -rotate-6 shadow-[20px_20px_0px_0px_rgba(0,0,0,1)]" />
                <div className="w-[90%] h-[100%] rounded-full border-8 border-black overflow-hidden relative z-10 group">
                  <img 
                    src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1500&auto=format&fit=crop" 
                    alt="Barber working" 
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                </div>
                {/* Badge */}
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-secondary border-8 border-black rounded-full flex items-center justify-center rotate-12 z-20 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <div className="text-center">
                    <div className="text-6xl font-heading text-black leading-none">10K+</div>
                    <div className="text-xs font-black text-black/50 uppercase">HAPPY CLIENTS</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 relative overflow-hidden bg-white">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-secondary border-8 border-black p-12 md:p-20 rounded-[4rem] shadow-[24px_24px_0px_0px_rgba(0,0,0,1)] text-center relative overflow-hidden"
            >
              {/* Decorative graphic */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-vibrant-orange border-4 border-black rounded-full opacity-50" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-vibrant-yellow border-4 border-black rounded-full opacity-50" />
              
              <h2 className="text-6xl md:text-7xl font-heading font-black text-black uppercase mb-10 leading-none">OUR VIBE</h2>
              <p className="text-3xl md:text-4xl text-white font-black uppercase italic leading-tight mb-12 tracking-tight">
                &quot;Grooming is your armor. We don&apos;t just cut hair; we craft confidence and curate a culture of style.&quot;
              </p>
              <div className="flex justify-center gap-8">
                 {[
                   { icon: Star, label: "PREMIUM" },
                   { icon: Award, label: "PRECISION" },
                   { icon: Users, label: "CULTURE" }
                 ].map((item, idx) => (
                   <div key={idx} className="flex flex-col items-center gap-2">
                     <div className="w-16 h-16 bg-white border-4 border-black rounded-[1.25rem] flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(255,100,50,1)]">
                        <item.icon className="w-8 h-8 text-black" strokeWidth={3} />
                     </div>
                     <span className="text-xs font-black text-black uppercase tracking-widest">{item.label}</span>
                   </div>
                 ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-7xl md:text-8xl font-heading font-black text-black uppercase leading-none mb-6">
                MASTER <br /> <span className="text-vibrant-blue">CRAFTSMEN</span>
              </h2>
              <p className="text-2xl font-bold text-black/50 uppercase tracking-wide">
                Meet the artisans behind the blades.
              </p>
            </div>
            <Link href="/book" className="hidden md:block">
              <div className="text-2xl font-black uppercase underline decoration-4 underline-offset-8 hover:text-vibrant-orange transition-colors">
                Book with them
              </div>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { name: "Julian Rossi", title: "Founder & Master Barber", image: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=800&auto=format&fit=crop", color: "bg-vibrant-yellow" },
              { name: "Elias Vance", title: "Senior Stylist", image: "https://images.unsplash.com/photo-1594819047050-99defca82545?q=80&w=800&auto=format&fit=crop", color: "bg-vibrant-orange" },
              { name: "Marcus Thorne", title: "Grooming Specialist", image: "https://images.unsplash.com/photo-1605497788044-5a32c707d2d6?q=80&w=800&auto=format&fit=crop", color: "bg-vibrant-blue" }
            ].map((member, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                <div className={`relative aspect-[3/4] mb-8 overflow-hidden border-8 border-black rounded-[4rem] group-hover:rotate-2 transition-transform duration-500 shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]`}>
                   {/* Background color block */}
                  <div className={`absolute inset-0 ${member.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-multiply`} />
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" 
                  />
                </div>
                <div>
                  <h3 className="text-4xl font-heading font-black text-black uppercase leading-none mb-2">{member.name}</h3>
                  <p className="text-xl font-bold text-black/40 uppercase tracking-widest">{member.title}</p>
                </div>
                {/* Floating graphic */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-white border-4 border-black rounded-xl flex items-center justify-center rotate-12 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                   <Scissors className="w-6 h-6 text-black" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
