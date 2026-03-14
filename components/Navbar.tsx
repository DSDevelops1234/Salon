"use client";

import Link from 'next/link';
import { Button } from './ui/button';
import { useUserStore } from '@/store/userStore';

export function Navbar() {
  const { user } = useUserStore();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-6 px-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link href="/" className="text-4xl font-heading font-black text-white tracking-widest">
          BARBR
        </Link>
        <div className="flex gap-1.5 mt-2">
          <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
          <div className="w-2.5 h-2.5 rounded-full bg-vibrant-blue" />
        </div>
      </div>

      <div className="hidden md:flex items-center bg-white/10 backdrop-blur-md px-8 py-3 rounded-full border border-white/20 gap-8">
        {[
          { name: 'Services', href: '/services' },
          { name: 'Gallery', href: '/gallery' },
          { name: 'About', href: '/about' },
          { name: 'Contact', href: '/contact' },
        ].map((link) => (
          <Link 
            key={link.name} 
            href={link.href} 
            className="text-white font-bold text-sm uppercase tracking-wider hover:text-accent transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Link href={user ? "/dashboard" : "/login"}>
          <Button variant="ghost" className="text-white font-bold uppercase tracking-wider text-xs">
            {user ? "My Account" : "Log In"}
          </Button>
        </Link>
        <Link href="/book">
          <Button className="bg-primary hover:bg-white text-white hover:text-black font-heading text-xl px-8 rounded-full transition-all shadow-lg">
            BOOK NOW
          </Button>
        </Link>
      </div>
    </nav>
  );
}
