import type { Metadata } from "next";
import { Outfit, Passion_One } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
  display: 'swap',
});

const passionOne = Passion_One({
  weight: ['400', '700', '900'],
  subsets: ["latin"],
  variable: "--font-passion-one",
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "BARBR | Luxury Salon & Grooming Experience",
    template: "%s | BARBR"
  },
  description: "Premium salon services, expert stylists, and luxury grooming experiences. Book your appointment at BARBR — where style meets excellence.",
  keywords: ["salon", "barber", "haircut", "grooming", "luxury salon", "booking", "skin fade", "beard trim", "hair spa"],
  authors: [{ name: "BARBR" }],
  creator: "BARBR",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "BARBR",
    title: "BARBR | Luxury Salon & Grooming Experience",
    description: "Premium salon services, expert stylists, and luxury grooming experiences. Book online today.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BARBR | Luxury Salon & Grooming Experience",
    description: "Premium salon services, expert stylists, and luxury grooming experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${passionOne.variable} font-sans`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
