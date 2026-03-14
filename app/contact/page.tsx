'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Sparkles } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-vibrant-beige pt-32 pb-24 overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-40 -left-20 w-80 h-80 bg-vibrant-yellow rounded-full blur-3xl opacity-30" />
      <div className="absolute top-1/2 -right-20 w-96 h-96 bg-secondary rounded-full blur-3xl opacity-20" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-black text-vibrant-yellow px-8 py-3 rounded-full font-black uppercase tracking-widest text-sm mb-8 shadow-[6px_6px_0px_0px_rgba(34,197,94,1)]"
          >
            <MessageCircle className="w-6 h-6" /> GET IN TOUCH
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl md:text-9xl font-heading font-black text-black mb-8 uppercase leading-none tracking-tighter"
          >
            STOP BY <br /> <span className="text-vibrant-orange underline decoration-[12px] underline-offset-[12px]">THE LAB</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl font-bold text-black/50 max-w-2xl mx-auto uppercase tracking-wide"
          >
            Reach out to schedule an appointment or just say hello. We&apos;re here for your transformation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Details Location */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-12"
          >
            <div className="bg-white border-8 border-black p-12 rounded-[3.5rem] shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-transform duration-300">
              <h2 className="text-5xl font-heading font-black text-black mb-10 uppercase leading-none">THE HQ</h2>
              <div className="space-y-10">
                <div className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-vibrant-yellow border-4 border-black rounded-[1.25rem] flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <MapPin className="w-8 h-8 text-black" strokeWidth={3} />
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-black/40 uppercase tracking-widest mb-1">STREET ADDRESS</h3>
                    <p className="text-xl font-bold text-black uppercase">123 Luxury Avenue, Suite 400, Beverly Hills, CA</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-vibrant-orange border-4 border-black rounded-[1.25rem] flex items-center justify-center shrink-0 group-hover:-rotate-12 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Phone className="w-8 h-8 text-black" strokeWidth={3} />
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-black/40 uppercase tracking-widest mb-1">PHONE NUMBER</h3>
                    <p className="text-xl font-bold text-black uppercase">(555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-secondary border-4 border-black rounded-[1.25rem] flex items-center justify-center shrink-0 group-hover:rotate-6 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Mail className="w-8 h-8 text-white" strokeWidth={3} />
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-black/40 uppercase tracking-widest mb-1">EMAIL CONCIERGE</h3>
                    <p className="text-xl font-bold text-black uppercase">concierge@barbr.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-black border-8 border-black p-12 rounded-[3.5rem] shadow-[20px_20px_0px_0px_rgba(34,197,94,1)] text-white">
              <h2 className="text-5xl font-heading font-black text-vibrant-yellow mb-10 uppercase leading-none flex items-center gap-4">
                <Clock className="w-10 h-10" /> HOURS
              </h2>
              <div className="space-y-6">
                {[
                  { day: "MON - FRI", hours: "9AM - 8PM" },
                  { day: "SATURDAY", hours: "9AM - 6PM" },
                  { day: "SUNDAY", hours: "CLOSED", color: "text-vibrant-orange" }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b-2 border-white/10 pb-4 last:border-0 last:pb-0">
                    <span className="text-sm font-black uppercase tracking-widest">{item.day}</span>
                    <span className={`text-xl font-black ${item.color || 'text-white'}`}>{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white border-8 border-black p-10 md:p-14 rounded-[4rem] shadow-[24px_24px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden"
          >
             <div className="absolute top-4 right-4 text-vibrant-yellow animate-pulse">
                <Sparkles className="w-12 h-12" />
             </div>
            <h2 className="text-5xl font-heading font-black text-black mb-10 uppercase leading-none">SEND A MESSAGE</h2>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black text-black/40 uppercase tracking-widest ml-4">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-vibrant-beige border-4 border-black rounded-[1.5rem] p-6 text-xl font-bold text-black placeholder:text-black/10 focus:outline-none focus:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                    placeholder="JOHN DOE"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-black/40 uppercase tracking-widest ml-4">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full bg-vibrant-beige border-4 border-black rounded-[1.5rem] p-6 text-xl font-bold text-black placeholder:text-black/10 focus:outline-none focus:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                    placeholder="YOU@EXAMPLE.COM"
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-black text-black/40 uppercase tracking-widest ml-4">Subject</label>
                <input 
                  type="text" 
                  className="w-full bg-vibrant-beige border-4 border-black rounded-[1.5rem] p-6 text-xl font-bold text-black placeholder:text-black/10 focus:outline-none focus:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                  placeholder="WHAT&apos;S ON YOUR MIND?"
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-black/40 uppercase tracking-widest ml-4">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-vibrant-beige border-4 border-black rounded-[2rem] p-6 text-xl font-bold text-black placeholder:text-black/10 focus:outline-none focus:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] resize-none"
                  placeholder="DROP US A LINE..."
                />
              </div>

              <Button className="w-full bg-black hover:bg-vibrant-orange text-white font-heading text-4xl uppercase py-10 rounded-[2rem] border-4 border-black transition-all shadow-[10px_10px_0px_0px_rgba(255,100,50,1)] active:shadow-none active:translate-x-1 active:translate-y-1">
                SEND MESSAGE
                <Send className="w-8 h-8 ml-3" strokeWidth={3} />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
