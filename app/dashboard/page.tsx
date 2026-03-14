'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CalendarDays, Clock, Scissors, User, LogOut, Star, Sparkles, TrendingUp, History } from 'lucide-react';
import Link from 'next/link';

export default function CustomerDashboard() {
  const supabase = createClient();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (!authUser) {
        router.push('/login');
        return;
      }
      setUser(authUser);

      const [{ data: profileData }, { data: bookingData }] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', authUser.id).single(),
        supabase.from('bookings').select('*, services(name, price), staff(name)').eq('user_id', authUser.id).order('booking_date', { ascending: false })
      ]);

      setProfile(profileData);
      setBookings(bookingData ?? []);
      setLoading(false);
    }
    loadData();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center pt-24">
        <div className="w-16 h-16 border-8 border-black border-t-vibrant-blue rounded-full animate-spin mb-4" />
        <p className="text-2xl font-black uppercase tracking-widest text-black">Loading your stats...</p>
      </div>
    );
  }

  const upcomingBookings = bookings.filter(b => b.status === 'pending' || b.status === 'confirmed');
  const pastBookings = bookings.filter(b => b.status === 'completed' || b.status === 'cancelled');

  return (
    <div className="min-h-screen bg-white pt-32 pb-24 overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl relative">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8 relative z-10">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              className="absolute -top-12 -left-8 w-24 h-24 bg-vibrant-yellow border-4 border-black rounded-full flex items-center justify-center -z-10 animate-bounce shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              <TrendingUp className="w-12 h-12 text-black" />
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-heading font-black text-black uppercase leading-none tracking-tighter">
              MY <span className="text-secondary">PROFILE</span>
            </h1>
            <div className="mt-4 inline-flex items-center gap-2 bg-black text-white px-4 py-1 rounded-lg font-bold text-sm tracking-widest">
              <User className="w-4 h-4 text-vibrant-blue" /> {user?.email}
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="/book">
              <Button className="h-16 px-8 bg-vibrant-orange hover:bg-black text-white font-black uppercase tracking-widest text-lg border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all rounded-2xl">
                <CalendarDays className="w-6 h-6 mr-2" /> NEW BOOKING
              </Button>
            </Link>
            <Button variant="outline" onClick={handleLogout} className="h-16 px-8 border-4 border-black text-black font-black uppercase tracking-widest text-lg hover:bg-black hover:text-white transition-all rounded-2xl">
              <LogOut className="w-6 h-6 mr-2" /> EXIT
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {[
            { label: 'Total Visits', value: bookings.length, icon: CalendarDays, color: 'bg-vibrant-blue' },
            { label: 'Upcoming', value: upcomingBookings.length, icon: Clock, color: 'bg-vibrant-yellow' },
            { label: 'Experience', value: `${new Set(bookings.map(b => b.service_id)).size}+ Services`, icon: Scissors, color: 'bg-secondary' },
            { label: 'Loyalty', value: 'Level 1', icon: Star, color: 'bg-vibrant-orange' }
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border-4 border-black p-8 rounded-[2.5rem] shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all group"
              >
                <div className={`${stat.color} w-16 h-16 border-4 border-black rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}>
                  <Icon className="w-8 h-8 text-black" />
                </div>
                <p className="text-4xl font-heading font-black text-black uppercase leading-none mb-1">{stat.value}</p>
                <p className="text-sm font-black text-black/40 uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Upcoming Bookings */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-10">
               <Sparkles className="w-10 h-10 text-vibrant-yellow" />
               <h2 className="text-4xl font-heading font-black text-black uppercase tracking-tighter">UPCOMING HITS</h2>
            </div>
            {upcomingBookings.length === 0 ? (
              <div className="bg-vibrant-beige/30 border-4 border-black border-dashed rounded-[3rem] p-16 text-center">
                <p className="text-2xl font-black text-black/30 uppercase tracking-widest mb-8">NO UPCOMING SHOWS</p>
                <Link href="/book">
                  <Button className="h-16 px-12 bg-black text-white font-black uppercase tracking-widest text-lg rounded-2xl shadow-[8px_8px_0px_0px_rgba(34,197,94,1)]">
                    BOOK NOW
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-8">
                {upcomingBookings.map((booking) => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white border-8 border-black rounded-[3rem] p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 shadow-[16px_16px_0px_0px_rgba(59,130,246,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all group"
                  >
                    <div className="flex-1">
                      <div className="inline-block bg-black text-white px-4 py-1 rounded-lg font-black text-xs tracking-widest mb-4">
                        CONFIRMED
                      </div>
                      <h3 className="text-4xl font-heading font-black text-black uppercase leading-none group-hover:text-vibrant-blue transition-colors">{booking.services?.name || 'Service'}</h3>
                      <p className="text-xl font-bold text-black/50 uppercase tracking-wide mt-2">with {booking.staff?.name || 'Stylist'}</p>
                    </div>
                    <div className="w-full md:w-auto flex flex-col items-end gap-2">
                      <div className="flex items-center gap-3 text-2xl font-black text-black uppercase tracking-tighter">
                        <CalendarDays className="w-8 h-8 text-vibrant-blue" /> {booking.booking_date}
                      </div>
                      <div className="flex items-center gap-3 text-xl font-black text-black/40 uppercase tracking-tighter">
                        <Clock className="w-6 h-6 text-vibrant-yellow" /> {booking.booking_time}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
             <div className="flex items-center gap-4 mb-10">
               <History className="w-10 h-10 text-secondary" />
               <h2 className="text-4xl font-heading font-black text-black uppercase tracking-tighter">HISTORY</h2>
            </div>
            <div className="bg-black border-4 border-black rounded-[3rem] p-10 shadow-[16px_16px_0px_0px_rgba(234,179,8,1)]">
              {pastBookings.length === 0 ? (
                 <p className="text-xl font-black text-white/20 uppercase tracking-widest text-center py-10">NO PAST EVENTS</p>
              ) : (
                <div className="space-y-6">
                  {pastBookings.map((booking) => (
                    <div key={booking.id} className="border-b-4 border-white/10 pb-6 last:border-0 last:pb-0">
                      <div className="flex justify-between items-start mb-2">
                         <h4 className="text-xl font-black text-white uppercase leading-none tracking-tight">{booking.services?.name}</h4>
                         <span className="text-secondary font-black text-lg tracking-tighter">₹{booking.services?.price || booking.total_price}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-white/40 font-bold uppercase tracking-widest">{booking.booking_date}</span>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                          booking.status === 'completed' ? 'bg-secondary text-white' : 'bg-vibrant-orange text-white'
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-10 pt-10 border-t-4 border-white/10">
                 <p className="text-xs font-black text-white/30 uppercase tracking-[0.2em] mb-4">MEMBER SINCE</p>
                 <p className="text-4xl font-heading font-black text-white uppercase leading-none">{new Date(user?.created_at).getFullYear()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="fixed -bottom-20 -right-20 w-80 h-80 bg-vibrant-blue/10 border-8 border-black rounded-full -z-10 blur-3xl" />
        <div className="fixed top-1/2 -left-40 w-80 h-80 bg-vibrant-orange/10 border-8 border-black rounded-full -z-10 blur-3xl" />
      </div>
    </div>
  );
}
