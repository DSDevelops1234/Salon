import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About",
  description: "Discover the story behind BARBR — our philosophy, our master craftsmen, and our commitment to luxury grooming."
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
