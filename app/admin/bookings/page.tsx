'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Button } from '@/components/ui/button';

export default function AdminBookingsPage() {
  const supabase = createClient();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('bookings')
      .select('*, services(name, price), staff(name)')
      .order('booking_date', { ascending: false });
    setBookings(data ?? []);
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('bookings').update({ status }).eq('id', id);
    fetchBookings();
  };

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-playfair font-bold text-white uppercase tracking-widest">Booking Management</h1>
        <p className="text-gray-400 font-light mt-1">View and manage all customer appointments.</p>
      </div>

      <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
        {loading ? (
          <p className="text-gray-400 py-8 text-center">Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p className="text-gray-500 py-8 text-center font-light">No bookings found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-gray-500 uppercase tracking-wider text-xs">
                  <th className="text-left py-3 px-4">Customer</th>
                  <th className="text-left py-3 px-4">Service</th>
                  <th className="text-left py-3 px-4">Stylist</th>
                  <th className="text-left py-3 px-4">Date</th>
                  <th className="text-left py-3 px-4">Time</th>
                  <th className="text-left py-3 px-4">Price</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-white/5 text-gray-300 hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4">
                      <div>
                        <p className="text-white font-medium">{booking.customer_name || 'N/A'}</p>
                        <p className="text-gray-500 text-xs">{booking.customer_email}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">{booking.services?.name || 'N/A'}</td>
                    <td className="py-3 px-4">{booking.staff?.name || 'N/A'}</td>
                    <td className="py-3 px-4">{booking.booking_date}</td>
                    <td className="py-3 px-4">{booking.booking_time}</td>
                    <td className="py-3 px-4">₹{booking.services?.price || booking.total_price || '—'}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        booking.status === 'confirmed' ? 'bg-green-500/10 text-green-400' :
                        booking.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400' :
                        booking.status === 'cancelled' ? 'bg-red-500/10 text-red-400' :
                        'bg-blue-500/10 text-blue-400'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        {booking.status === 'pending' && (
                          <Button size="sm" className="bg-green-600 hover:bg-green-500 text-white text-xs" onClick={() => updateStatus(booking.id, 'confirmed')}>
                            Confirm
                          </Button>
                        )}
                        {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                          <Button size="sm" variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs" onClick={() => updateStatus(booking.id, 'cancelled')}>
                            Cancel
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
