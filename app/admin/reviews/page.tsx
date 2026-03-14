'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Star } from 'lucide-react';

export default function AdminReviewsPage() {
  const supabase = createClient();
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('reviews')
      .select('*, profiles(first_name, last_name), services(name)')
      .order('created_at', { ascending: false });
    setReviews(data ?? []);
    setLoading(false);
  };

  const deleteReview = async (id: string) => {
    await supabase.from('reviews').delete().eq('id', id);
    fetchReviews();
  };

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-playfair font-bold text-white uppercase tracking-widest">Reviews</h1>
        <p className="text-gray-400 font-light mt-1">View and moderate customer feedback.</p>
      </div>

      <div className="bg-[#111] border border-white/5 rounded-2xl p-6">
        {loading ? (
          <p className="text-gray-400 py-8 text-center">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <p className="text-gray-500 py-8 text-center font-light">No reviews yet. They&apos;ll appear here when customers leave feedback.</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="p-6 border border-white/5 rounded-xl bg-[#0A0A0A] hover:border-white/10 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-white font-bold">
                        {review.profiles?.first_name} {review.profiles?.last_name || ''}
                      </span>
                      <span className="text-gray-500 text-sm">•</span>
                      <span className="text-gray-500 text-sm">{review.services?.name || 'General'}</span>
                    </div>
                    <div className="flex text-yellow-400 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-700'}`} />
                      ))}
                    </div>
                    <p className="text-gray-300 font-light italic">&quot;{review.comment}&quot;</p>
                    <p className="text-gray-600 text-xs mt-3">{new Date(review.created_at).toLocaleDateString()}</p>
                  </div>
                  <button
                    onClick={() => deleteReview(review.id)}
                    className="text-gray-600 hover:text-red-400 transition-colors text-xs uppercase tracking-wider"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
