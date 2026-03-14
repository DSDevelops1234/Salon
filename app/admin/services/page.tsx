'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Button } from '@/components/ui/button';
import { Plus, Pencil, Trash2 } from 'lucide-react';

export default function AdminServicesPage() {
  const supabase = createClient();
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    setLoading(true);
    const { data } = await supabase.from('services').select('*').order('category');
    setServices(data ?? []);
    setLoading(false);
  };

  const toggleActive = async (id: string, currentState: boolean) => {
    await supabase.from('services').update({ is_active: !currentState }).eq('id', id);
    fetchServices();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-white uppercase tracking-widest">Services</h1>
          <p className="text-gray-400 font-light mt-1">Manage your salon&apos;s service catalog.</p>
        </div>
        <Button className="bg-primary hover:bg-white text-black font-bold uppercase tracking-widest">
          <Plus className="w-4 h-4 mr-2" /> Add Service
        </Button>
      </div>

      <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
        {loading ? (
          <p className="text-gray-400 py-8 text-center">Loading services...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-gray-500 uppercase tracking-wider text-xs">
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Category</th>
                  <th className="text-left py-3 px-4">Price</th>
                  <th className="text-left py-3 px-4">Duration</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.id} className="border-b border-white/5 text-gray-300 hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 text-white font-medium">{service.name}</td>
                    <td className="py-3 px-4">
                      <span className="text-xs text-primary uppercase tracking-widest bg-primary/10 px-2 py-1 rounded-full">{service.category}</span>
                    </td>
                    <td className="py-3 px-4">₹{service.price}</td>
                    <td className="py-3 px-4">{service.duration} min</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => toggleActive(service.id, service.is_active)}
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          service.is_active ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                        }`}
                      >
                        {service.is_active ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button className="text-gray-500 hover:text-white transition-colors"><Pencil className="w-4 h-4" /></button>
                        <button className="text-gray-500 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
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
