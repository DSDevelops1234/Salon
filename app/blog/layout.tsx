import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Journal",
  description: "Style tips, grooming guides, and the latest from the world of modern barbering by BARBR."
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
