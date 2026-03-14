import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Book Appointment",
  description: "Book your luxury grooming appointment at BARBR. Choose your service, stylist, and preferred time slot."
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
