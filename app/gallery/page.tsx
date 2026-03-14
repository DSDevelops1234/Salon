'use client';

import { motion } from 'framer-motion';

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop", color: "bg-vibrant-orange" },
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop", color: "bg-vibrant-yellow" },
  { src: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?q=80&w=800&auto=format&fit=crop", color: "bg-white" },
  { src: "https://images.unsplash.com/photo-1512496015851-a1fbafad785a?q=80&w=800&auto=format&fit=crop", color: "bg-secondary" },
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop", color: "bg-vibrant-orange" },
  { src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop", color: "bg-vibrant-yellow" },
  { src: "https://images.unsplash.com/photo-1520338661084-680395057c93?q=80&w=800&auto=format&fit=crop", color: "bg-white" },
  { src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=800&auto=format&fit=crop", color: "bg-secondary" },
  { src: "https://images.unsplash.com/photo-1471333055227-302636f06877?q=80&w=800&auto=format&fit=crop", color: "bg-vibrant-orange" },
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-vibrant-blue pt-40 pb-24 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-vibrant-yellow rounded-full blur-3xl opacity-30 animate-pulse" />
      <div className="absolute bottom-40 right-10 w-64 h-64 bg-secondary rounded-full blur-3xl opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-7xl md:text-9xl font-heading font-black text-black uppercase mb-8 leading-none tracking-tighter"
          >
            Style <br/><span className="text-white">Gallery</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-black/70 font-bold max-w-2xl mx-auto uppercase tracking-widest"
          >
            A showcase of precision and personality.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {galleryImages.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30, rotate: index % 2 === 0 ? -2 : 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02, rotate: index % 2 === 0 ? 2 : -2 }}
              className={`relative aspect-[4/5] p-4 ${item.color} rounded-[3rem] border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer overflow-hidden group`}
            >
              <img 
                src={item.src} 
                alt={`Style ${index + 1}`} 
                className="w-full h-full object-cover rounded-[2rem] border-2 border-black group-hover:grayscale-0 transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
