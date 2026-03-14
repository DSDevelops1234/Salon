import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Gallery",
  description: "A visual showcase of masterfully crafted cuts, styles, and the ambient luxury of BARBR salon."
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
