import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Services",
  description: "Browse our full catalog of premium salon services including haircuts, beard grooming, and luxury treatments at BARBR."
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
