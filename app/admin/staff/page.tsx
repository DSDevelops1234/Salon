'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Button } from '@/components/ui/button';
import { Plus, Star } from 'lucide-react';

export default function AdminStaffPage() {
  const supabase = createClient();
  const [staff, setStaff] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    setLoading(true);
    const { data } = await supabase.from('staff').select('*').order('name');
    setStaff(data ?? []);
    setLoading(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white uppercase tracking-widest">Staff</h1>
          <p className="text-gray-400 font-light mt-1">Manage your team of expert stylists and barbers.</p>
        </div>
        <Button className="bg-primary hover:bg-white text-black font-bold uppercase tracking-widest">
          <Plus className="w-4 h-4 mr-2" /> Add Staff
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="text-gray-400 col-span-full py-8 text-center">Loading staff...</p>
        ) : staff.map((member) => (
          <div key={member.id} className="bg-[#111] border border-white/5 rounded-2xl p-6 hover:border-primary/20 transition-colors">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl font-playfair">
                {member.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-lg font-playfair font-bold text-white">{member.name}</h3>
                <p className="text-sm text-primary">{member.role}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm border-t border-white/5 pt-4">
              <div className="flex justify-between text-gray-400">
                <span>Specialization</span>
                <span className="text-white">{member.specialization || 'General'}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Experience</span>
                <span className="text-white">{member.experience_years} years</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Rating</span>
                <span className="flex items-center gap-1 text-yellow-400">
                  <Star className="w-4 h-4 fill-current" /> {member.rating}
                </span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Status</span>
                <span className={member.is_active ? 'text-green-400' : 'text-red-400'}>
                  {member.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
