'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CalendarDays, ArrowRight, BookOpen, TrendingUp } from 'lucide-react';

const blogPosts = [
  {
    slug: 'ultimate-guide-to-skin-fades',
    title: "The Ultimate Guide to Skin Fades",
    excerpt: "Everything you need to know about the most requested haircut in modern barbering — from low to high, bald to shadow.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop",
    date: "March 10, 2026",
    category: "Haircuts",
    accent: "bg-vibrant-orange"
  },
  {
    slug: 'grooming-essentials-every-man-needs',
    title: "5 Grooming Essentials Every Man Needs",
    excerpt: "Build your daily grooming ritual with these must-have products that keep you looking sharp between salon visits.",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop",
    date: "March 5, 2026",
    category: "Grooming Tips",
    accent: "bg-vibrant-yellow"
  },
  {
    slug: 'history-of-hot-towel-shave',
    title: "The Art & History of the Hot Towel Shave",
    excerpt: "Tracing the origins of the hot towel shave from the Ottoman Empire to the modern luxury barbershop experience.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop",
    date: "February 28, 2026",
    category: "Culture",
    accent: "bg-secondary"
  },
  {
    slug: 'beard-care-winter',
    title: "Beard Care: Surviving the Winter",
    excerpt: "Cold weather can wreak havoc on your facial hair. Learn how to keep your beard moisturized, styled, and healthy all winter.",
    image: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=800&auto=format&fit=crop",
    date: "February 20, 2026",
    category: "Beard Care",
    accent: "bg-vibrant-blue"
  },
  {
    slug: 'choosing-right-hairstyle-face-shape',
    title: "Choosing the Right Hairstyle for Your Face Shape",
    excerpt: "Oval, square, round, or diamond — discover which cuts complement your features and elevate your look.",
    image: "https://images.unsplash.com/photo-1605497788044-5a32c707d2d6?q=80&w=800&auto=format&fit=crop",
    date: "February 14, 2026",
    category: "Style Guide",
    accent: "bg-vibrant-orange"
  },
  {
    slug: 'pre-wedding-grooming-checklist',
    title: "The Groom\u0027s Pre-Wedding Grooming Checklist",
    excerpt: "A timeline-based guide to looking your absolute best on the big day, starting weeks in advance.",
    image: "https://images.unsplash.com/photo-1512496015851-a1fbafad785a?q=80&w=800&auto=format&fit=crop",
    date: "February 7, 2026",
    category: "Special Occasions",
    accent: "bg-vibrant-yellow"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-24 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl relative">
        {/* Header */}
        <div className="text-center mb-24 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 rounded-full font-black uppercase tracking-widest text-sm mb-8 shadow-[6px_6px_0px_0px_rgba(59,130,246,1)]"
          >
            <BookOpen className="w-6 h-6 text-vibrant-blue" /> THE JOURNAL
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl md:text-9xl font-heading font-black text-black mb-8 uppercase leading-none tracking-tighter"
          >
            LATEST <span className="text-vibrant-blue">HITS</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl font-bold text-black/50 max-w-2xl mx-auto uppercase tracking-wide"
          >
            Style tips, grooming guides, and the latest from the world of modern barbering.
          </motion.p>

          {/* Floating decorative elements */}
          <div className="absolute -top-10 left-0 w-32 h-32 bg-vibrant-yellow border-4 border-black rounded-full rotate-12 -z-10 opacity-50" />
          <div className="absolute top-1/2 -right-10 w-40 h-40 bg-vibrant-orange border-4 border-black rounded-full -rotate-6 -z-10 opacity-30" />
        </div>

        {/* Featured Post */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-32 group"
        >
          <Link href={`/blog/${blogPosts[0].slug}`} className="block">
            <div className="bg-white border-8 border-black rounded-[4rem] overflow-hidden flex flex-col lg:flex-row shadow-[32px_32px_0px_0px_rgba(34,197,94,1)] hover:translate-x-2 hover:translate-y-2 hover:shadow-none transition-all duration-500">
              <div className="lg:w-1/2 h-[400px] lg:h-auto overflow-hidden border-b-8 lg:border-b-0 lg:border-r-8 border-black">
                <img src={blogPosts[0].image} alt={blogPosts[0].title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
              </div>
              <div className="lg:w-1/2 p-10 md:p-20 flex flex-col justify-center relative">
                <div className="absolute top-10 right-10">
                   <TrendingUp className="w-16 h-16 text-vibrant-orange opacity-20" />
                </div>
                <div className="inline-block bg-secondary text-white px-6 py-2 rounded-full font-black uppercase tracking-widest text-sm mb-8 w-fit shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  {blogPosts[0].category}
                </div>
                <h2 className="text-5xl md:text-6xl font-heading font-black text-black mb-8 leading-none uppercase tracking-tight group-hover:text-vibrant-orange transition-colors">
                  {blogPosts[0].title}
                </h2>
                <p className="text-2xl font-bold text-black/60 mb-10 leading-relaxed uppercase tracking-wide">{blogPosts[0].excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-black/40 font-black uppercase tracking-widest">
                    <CalendarDays className="w-6 h-6" /> {blogPosts[0].date}
                  </div>
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center group-hover:bg-vibrant-orange transition-colors">
                     <ArrowRight className="w-8 h-8 text-white" strokeWidth={3} />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {blogPosts.slice(1).map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="bg-white border-8 border-black rounded-[4rem] overflow-hidden shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-300">
                  <div className="h-72 overflow-hidden border-b-8 border-black relative">
                     <div className={`absolute top-6 left-6 z-10 ${post.accent} text-black px-4 py-1 rounded-full font-black uppercase tracking-widest text-xs border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}>
                        {post.category}
                     </div>
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                  </div>
                  <div className="p-10 relative">
                    <h3 className="text-3xl font-heading font-black text-black mb-6 uppercase leading-tight group-hover:text-vibrant-blue transition-colors">{post.title}</h3>
                    <p className="text-xl font-bold text-black/40 mb-8 line-clamp-2 uppercase tracking-wide leading-snug">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase tracking-widest text-black/30 flex items-center gap-2">
                        <CalendarDays className="w-4 h-4" /> {post.date}
                      </span>
                      <div className="w-12 h-12 bg-black rounded-[1.25rem] flex items-center justify-center group-hover:bg-vibrant-blue transition-colors">
                        <ArrowRight className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
