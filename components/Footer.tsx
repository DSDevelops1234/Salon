import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary pt-24 pb-12 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-heading mb-6 tracking-widest">BARBR</h3>
            <p className="text-white/60 font-light leading-relaxed max-w-xs mb-8">
              Redefining the modern barbershop experience with bold style and precision.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-secondary transition-all">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-secondary transition-all">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-secondary transition-all">
                <Twitter className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-white/60 font-medium">
              <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/gallery" className="hover:text-accent transition-colors">Gallery</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Book Now</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg mb-6 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-4 text-white/60">
              <li>123 Luxury Lane, NY 10001</li>
              <li>+1 (555) 000-BARB</li>
              <li>hello@barbr.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 text-center">
          <h1 className="text-[12vw] font-heading font-black text-white/5 uppercase leading-none select-none">
            BARBR
          </h1>
          <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 uppercase tracking-[0.2em]">
            <p>&copy; 2024 BARBR. All rights reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0 font-bold">
              <Link href="#">Privacy Policy</Link>
              <Link href="#">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
