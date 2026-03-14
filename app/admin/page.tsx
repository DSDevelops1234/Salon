'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { CalendarDays, DollarSign, Users, Scissors } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatCard {
  label: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
}

export default function AdminDashboard() {
  const supabase = createClient();
  const [stats, setStats] = useState<StatCard[]>([]);
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const [
        { count: bookingCount },
        { count: serviceCount },
        { count: staffCount },
        { data: bookings }
      ] = await Promise.all([
        supabase.from('bookings').select('*', { count: 'exact', head: true }),
        supabase.from('services').select('*', { count: 'exact', head: true }),
        supabase.from('staff').select('*', { count: 'exact', head: true }),
        supabase.from('bookings').select('*, services(name), staff(name)').order('created_at', { ascending: false }).limit(5)
      ]);

      setStats([
        { label: 'Total Bookings', value: bookingCount ?? 0, icon: CalendarDays, color: 'text-blue-400' },
        { label: 'Revenue', value: '₹0', icon: DollarSign, color: 'text-green-400' },
        { label: 'Services', value: serviceCount ?? 0, icon: Scissors, color: 'text-primary' },
        { label: 'Staff', value: staffCount ?? 0, icon: Users, color: 'text-purple-400' },
      ]);
      setRecentBookings(bookings ?? []);
      setLoading(false);
    }
    fetchData();
  }, []);

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-playfair font-bold text-white uppercase tracking-widest">Dashboard</h1>
        <p className="text-gray-400 font-light mt-1">Welcome back. Here&apos;s an overview of your salon.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#111] border border-white/5 p-6 rounded-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</span>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <span className="text-3xl font-playfair font-bold text-white">{stat.value}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Bookings */}
      <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
        <h2 className="text-xl font-playfair font-bold text-white mb-6">Recent Bookings</h2>
        {loading ? (
          <p className="text-gray-400 py-8 text-center">Loading...</p>
        ) : recentBookings.length === 0 ? (
          <p className="text-gray-500 py-8 text-center font-light">No bookings yet. They&apos;ll appear here once customers start booking.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-gray-500 uppercase tracking-wider text-xs">
                  <th className="text-left py-3 px-4">Customer</th>
                  <th className="text-left py-3 px-4">Service</th>
                  <th className="text-left py-3 px-4">Date</th>
                  <th className="text-left py-3 px-4">Time</th>
                  <th className="text-left py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-white/5 text-gray-300 hover:bg-white/5">
                    <td className="py-3 px-4">{booking.customer_name || 'N/A'}</td>
                    <td className="py-3 px-4">{booking.services?.name || 'N/A'}</td>
                    <td className="py-3 px-4">{booking.booking_date}</td>
                    <td className="py-3 px-4">{booking.booking_time}</td>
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
